"use server";

import crypto from "node:crypto";
import bcrypt from "bcryptjs";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { query } from "@/lib/db";
import { requireAdminActionSession, requireStaffActionSession } from "@/lib/admin-auth";

function revalidatePublic(paths) {
  for (const p of paths) {
    revalidatePath(p);
  }
}

/* ==================== LEADS ==================== */

const leadStatusSchema = z.object({
  id: z.string().min(1),
  status: z.enum(["NEW", "REVIEWED", "CLOSED"]),
});

export async function updateLeadStatusAction(_, formData) {
  await requireStaffActionSession();

  const parsed = leadStatusSchema.safeParse({
    id: String(formData.get("id") ?? ""),
    status: String(formData.get("status") ?? ""),
  });

  if (!parsed.success) {
    return { success: false, message: "Invalid lead status payload." };
  }

  await query(
    'UPDATE "Lead" SET "status" = $2::"LeadStatus", "updatedAt" = NOW() WHERE "id" = $1',
    [parsed.data.id, parsed.data.status]
  );

  revalidatePath("/admin/leads");
  revalidatePath("/admin");

  return { success: true, message: "Lead status updated." };
}

export async function deleteLeadAction(formData) {
  await requireStaffActionSession();

  const id = String(formData.get("id") ?? "");
  if (!id) return;

  await query('DELETE FROM "Lead" WHERE "id" = $1', [id]);
  revalidatePath("/admin/leads");
  revalidatePath("/admin");
}

/* ==================== COURSES ==================== */

const courseSchema = z.object({
  id: z.string().optional().default(""),
  slug: z.string().trim().min(2).regex(/^[a-z0-9-]+$/, "Slug must use lowercase letters, numbers, and hyphens."),
  level: z.string().trim().min(1, "Level is required."),
  price: z.string().trim().min(1, "Price is required."),
  imageUrl: z.string().trim().optional().default(""),
  status: z.enum(["DRAFT", "PUBLISHED"]),
  sortOrder: z.coerce.number().int().min(0).default(0),
  titleEn: z.string().trim().min(2),
  titleDe: z.string().trim().min(2),
  summaryEn: z.string().trim().min(2),
  summaryDe: z.string().trim().min(2),
  bodyEn: z.string().trim().min(2),
  bodyDe: z.string().trim().min(2),
});

export async function saveCourseAction(_, formData) {
  await requireStaffActionSession();

  const parsed = courseSchema.safeParse({
    id: String(formData.get("id") ?? ""),
    slug: String(formData.get("slug") ?? "").toLowerCase(),
    level: String(formData.get("level") ?? ""),
    price: String(formData.get("price") ?? ""),
    imageUrl: String(formData.get("imageUrl") ?? ""),
    status: String(formData.get("status") ?? "DRAFT"),
    sortOrder: formData.get("sortOrder") ?? 0,
    titleEn: String(formData.get("titleEn") ?? ""),
    titleDe: String(formData.get("titleDe") ?? ""),
    summaryEn: String(formData.get("summaryEn") ?? ""),
    summaryDe: String(formData.get("summaryDe") ?? ""),
    bodyEn: String(formData.get("bodyEn") ?? ""),
    bodyDe: String(formData.get("bodyDe") ?? ""),
  });

  if (!parsed.success) {
    return { success: false, message: parsed.error.issues[0]?.message ?? "Invalid course fields." };
  }

  const d = parsed.data;

  try {
    if (d.id) {
      await query(
        `
          UPDATE "Course"
          SET "slug" = $2, "level" = $3, "price" = $4, "imageUrl" = $5, "status" = $6::"ContentStatus",
              "sortOrder" = $7, "titleEn" = $8, "titleDe" = $9, "summaryEn" = $10, "summaryDe" = $11,
              "bodyEn" = $12, "bodyDe" = $13, "updatedAt" = NOW()
          WHERE "id" = $1
        `,
        [d.id, d.slug, d.level, d.price, d.imageUrl || null, d.status, d.sortOrder, d.titleEn, d.titleDe, d.summaryEn, d.summaryDe, d.bodyEn, d.bodyDe]
      );
    } else {
      await query(
        `
          INSERT INTO "Course" (
            "id", "slug", "level", "price", "imageUrl", "status", "sortOrder",
            "titleEn", "titleDe", "summaryEn", "summaryDe", "bodyEn", "bodyDe", "createdAt", "updatedAt"
          )
          VALUES ($1, $2, $3, $4, $5, $6::"ContentStatus", $7, $8, $9, $10, $11, $12, $13, NOW(), NOW())
        `,
        [crypto.randomUUID(), d.slug, d.level, d.price, d.imageUrl || null, d.status, d.sortOrder, d.titleEn, d.titleDe, d.summaryEn, d.summaryDe, d.bodyEn, d.bodyDe]
      );
    }
  } catch (error) {
    if (error?.code === "23505") {
      return { success: false, message: "A course with this slug already exists." };
    }
    throw error;
  }

  revalidatePublic(["/admin/courses", "/admin", "/en", "/de", "/en/courses", "/de/courses", `/en/courses/${d.slug}`, `/de/courses/${d.slug}`, "/en/portal", "/de/portal"]);

  return { success: true, message: d.id ? "Course updated." : "Course created." };
}

export async function deleteCourseAction(formData) {
  await requireStaffActionSession();

  const id = String(formData.get("id") ?? "");
  if (!id) return;

  await query('DELETE FROM "Course" WHERE "id" = $1', [id]);
  revalidatePublic(["/admin/courses", "/admin", "/en", "/de", "/en/courses", "/de/courses", "/en/portal", "/de/portal"]);
}

/* ==================== TEACHERS ==================== */

const teacherSchema = z.object({
  id: z.string().optional().default(""),
  slug: z.string().trim().min(2).regex(/^[a-z0-9-]+$/, "Slug must use lowercase letters, numbers, and hyphens."),
  imageUrl: z.string().trim().optional().default(""),
  flagCode: z.string().trim().max(10).optional().default("AT"),
  nationalityEn: z.string().trim().optional().default("Austria"),
  nationalityDe: z.string().trim().optional().default("Oesterreich"),
  status: z.enum(["DRAFT", "PUBLISHED"]),
  sortOrder: z.coerce.number().int().min(0).default(0),
  nameEn: z.string().trim().min(2),
  nameDe: z.string().trim().min(2),
  titleEn: z.string().trim().min(2),
  titleDe: z.string().trim().min(2),
  bioEn: z.string().trim().min(2),
  bioDe: z.string().trim().min(2),
});

export async function saveTeacherAction(_, formData) {
  await requireStaffActionSession();

  const parsed = teacherSchema.safeParse({
    id: String(formData.get("id") ?? ""),
    slug: String(formData.get("slug") ?? "").toLowerCase(),
    imageUrl: String(formData.get("imageUrl") ?? ""),
    flagCode: String(formData.get("flagCode") ?? "AT").toUpperCase(),
    nationalityEn: String(formData.get("nationalityEn") ?? "Austria"),
    nationalityDe: String(formData.get("nationalityDe") ?? "Oesterreich"),
    status: String(formData.get("status") ?? "DRAFT"),
    sortOrder: formData.get("sortOrder") ?? 0,
    nameEn: String(formData.get("nameEn") ?? ""),
    nameDe: String(formData.get("nameDe") ?? ""),
    titleEn: String(formData.get("titleEn") ?? ""),
    titleDe: String(formData.get("titleDe") ?? ""),
    bioEn: String(formData.get("bioEn") ?? ""),
    bioDe: String(formData.get("bioDe") ?? ""),
  });

  if (!parsed.success) {
    return { success: false, message: parsed.error.issues[0]?.message ?? "Invalid teacher fields." };
  }

  const d = parsed.data;

  try {
    if (d.id) {
      await query(
        `
          UPDATE "Teacher"
          SET "slug" = $2, "imageUrl" = $3, "flagCode" = $4, "nationalityEn" = $5, "nationalityDe" = $6,
              "status" = $7::"ContentStatus", "sortOrder" = $8, "nameEn" = $9, "nameDe" = $10,
              "titleEn" = $11, "titleDe" = $12, "bioEn" = $13, "bioDe" = $14, "updatedAt" = NOW()
          WHERE "id" = $1
        `,
        [d.id, d.slug, d.imageUrl || null, d.flagCode || null, d.nationalityEn || null, d.nationalityDe || null, d.status, d.sortOrder, d.nameEn, d.nameDe, d.titleEn, d.titleDe, d.bioEn, d.bioDe]
      );
    } else {
      await query(
        `
          INSERT INTO "Teacher" (
            "id", "slug", "imageUrl", "flagCode", "nationalityEn", "nationalityDe",
            "status", "sortOrder", "nameEn", "nameDe", "titleEn", "titleDe", "bioEn", "bioDe", "createdAt", "updatedAt"
          )
          VALUES ($1, $2, $3, $4, $5, $6, $7::"ContentStatus", $8, $9, $10, $11, $12, $13, $14, NOW(), NOW())
        `,
        [crypto.randomUUID(), d.slug, d.imageUrl || null, d.flagCode || null, d.nationalityEn || null, d.nationalityDe || null, d.status, d.sortOrder, d.nameEn, d.nameDe, d.titleEn, d.titleDe, d.bioEn, d.bioDe]
      );
    }
  } catch (error) {
    if (error?.code === "23505") {
      return { success: false, message: "A teacher with this slug already exists." };
    }
    throw error;
  }

  revalidatePublic(["/admin/teachers", "/en", "/de", "/en/teachers", "/de/teachers"]);
  return { success: true, message: d.id ? "Teacher updated." : "Teacher created." };
}

export async function deleteTeacherAction(formData) {
  await requireStaffActionSession();

  const id = String(formData.get("id") ?? "");
  if (!id) return;

  await query('DELETE FROM "Teacher" WHERE "id" = $1', [id]);
  revalidatePublic(["/admin/teachers", "/en", "/de", "/en/teachers", "/de/teachers"]);
}

/* ==================== BLOG POSTS ==================== */

const postSchema = z.object({
  id: z.string().optional().default(""),
  slug: z.string().trim().min(2).regex(/^[a-z0-9-]+$/, "Slug must use lowercase letters, numbers, and hyphens."),
  coverImageUrl: z.string().trim().optional().default(""),
  categoryEn: z.string().trim().min(2),
  categoryDe: z.string().trim().min(2),
  status: z.enum(["DRAFT", "PUBLISHED"]),
  publishedAt: z.string().trim().optional().default(""),
  titleEn: z.string().trim().min(2),
  titleDe: z.string().trim().min(2),
  excerptEn: z.string().trim().min(2),
  excerptDe: z.string().trim().min(2),
  bodyEn: z.string().trim().min(2),
  bodyDe: z.string().trim().min(2),
});

export async function savePostAction(_, formData) {
  await requireStaffActionSession();

  const parsed = postSchema.safeParse({
    id: String(formData.get("id") ?? ""),
    slug: String(formData.get("slug") ?? "").toLowerCase(),
    coverImageUrl: String(formData.get("coverImageUrl") ?? ""),
    categoryEn: String(formData.get("categoryEn") ?? ""),
    categoryDe: String(formData.get("categoryDe") ?? ""),
    status: String(formData.get("status") ?? "DRAFT"),
    publishedAt: String(formData.get("publishedAt") ?? ""),
    titleEn: String(formData.get("titleEn") ?? ""),
    titleDe: String(formData.get("titleDe") ?? ""),
    excerptEn: String(formData.get("excerptEn") ?? ""),
    excerptDe: String(formData.get("excerptDe") ?? ""),
    bodyEn: String(formData.get("bodyEn") ?? ""),
    bodyDe: String(formData.get("bodyDe") ?? ""),
  });

  if (!parsed.success) {
    return { success: false, message: parsed.error.issues[0]?.message ?? "Invalid blog post fields." };
  }

  const d = parsed.data;
  const publishedDate = d.publishedAt ? new Date(d.publishedAt) : d.status === "PUBLISHED" ? new Date() : null;

  try {
    if (d.id) {
      await query(
        `
          UPDATE "Post"
          SET "slug" = $2, "coverImageUrl" = $3, "categoryEn" = $4, "categoryDe" = $5,
              "status" = $6::"ContentStatus", "publishedAt" = $7, "titleEn" = $8, "titleDe" = $9,
              "excerptEn" = $10, "excerptDe" = $11, "bodyEn" = $12, "bodyDe" = $13, "updatedAt" = NOW()
          WHERE "id" = $1
        `,
        [d.id, d.slug, d.coverImageUrl || null, d.categoryEn, d.categoryDe, d.status, publishedDate, d.titleEn, d.titleDe, d.excerptEn, d.excerptDe, d.bodyEn, d.bodyDe]
      );
    } else {
      await query(
        `
          INSERT INTO "Post" (
            "id", "slug", "coverImageUrl", "categoryEn", "categoryDe", "status", "publishedAt",
            "titleEn", "titleDe", "excerptEn", "excerptDe", "bodyEn", "bodyDe", "createdAt", "updatedAt"
          )
          VALUES ($1, $2, $3, $4, $5, $6::"ContentStatus", $7, $8, $9, $10, $11, $12, $13, NOW(), NOW())
        `,
        [crypto.randomUUID(), d.slug, d.coverImageUrl || null, d.categoryEn, d.categoryDe, d.status, publishedDate, d.titleEn, d.titleDe, d.excerptEn, d.excerptDe, d.bodyEn, d.bodyDe]
      );
    }
  } catch (error) {
    if (error?.code === "23505") {
      return { success: false, message: "A post with this slug already exists." };
    }
    throw error;
  }

  revalidatePublic(["/admin/posts", "/en", "/de", "/en/blog", "/de/blog", `/en/blog/${d.slug}`, `/de/blog/${d.slug}`]);
  return { success: true, message: d.id ? "Post updated." : "Post created." };
}

export async function deletePostAction(formData) {
  await requireStaffActionSession();

  const id = String(formData.get("id") ?? "");
  if (!id) return;

  await query('DELETE FROM "Post" WHERE "id" = $1', [id]);
  revalidatePublic(["/admin/posts", "/en", "/de", "/en/blog", "/de/blog"]);
}

/* ==================== FAQ ITEMS ==================== */

const faqSchema = z.object({
  id: z.string().optional().default(""),
  key: z.string().trim().min(2).regex(/^[a-z0-9-]+$/, "Key must use lowercase letters, numbers, and hyphens."),
  sortOrder: z.coerce.number().int().min(0).default(0),
  questionEn: z.string().trim().min(3),
  questionDe: z.string().trim().min(3),
  answerEn: z.string().trim().min(3),
  answerDe: z.string().trim().min(3),
  active: z.boolean(),
});

export async function saveFaqAction(_, formData) {
  await requireStaffActionSession();

  const parsed = faqSchema.safeParse({
    id: String(formData.get("id") ?? ""),
    key: String(formData.get("key") ?? "").toLowerCase(),
    sortOrder: formData.get("sortOrder") ?? 0,
    questionEn: String(formData.get("questionEn") ?? ""),
    questionDe: String(formData.get("questionDe") ?? ""),
    answerEn: String(formData.get("answerEn") ?? ""),
    answerDe: String(formData.get("answerDe") ?? ""),
    active: formData.get("active") === "true" || formData.get("active") === "on",
  });

  if (!parsed.success) {
    return { success: false, message: parsed.error.issues[0]?.message ?? "Invalid FAQ fields." };
  }

  const d = parsed.data;

  try {
    if (d.id) {
      await query(
        `
          UPDATE "FaqItem"
          SET "key" = $2, "sortOrder" = $3, "questionEn" = $4, "questionDe" = $5,
              "answerEn" = $6, "answerDe" = $7, "active" = $8, "updatedAt" = NOW()
          WHERE "id" = $1
        `,
        [d.id, d.key, d.sortOrder, d.questionEn, d.questionDe, d.answerEn, d.answerDe, d.active]
      );
    } else {
      await query(
        `
          INSERT INTO "FaqItem" (
            "id", "key", "sortOrder", "questionEn", "questionDe", "answerEn", "answerDe", "active", "createdAt", "updatedAt"
          )
          VALUES ($1, $2, $3, $4, $5, $6, $7, $8, NOW(), NOW())
        `,
        [crypto.randomUUID(), d.key, d.sortOrder, d.questionEn, d.questionDe, d.answerEn, d.answerDe, d.active]
      );
    }
  } catch (error) {
    if (error?.code === "23505") {
      return { success: false, message: "An FAQ item with this key already exists." };
    }
    throw error;
  }

  revalidatePublic(["/admin/faqs", "/en", "/de", "/en/faq", "/de/faq"]);
  return { success: true, message: d.id ? "FAQ updated." : "FAQ created." };
}

export async function deleteFaqAction(formData) {
  await requireStaffActionSession();

  const id = String(formData.get("id") ?? "");
  if (!id) return;

  await query('DELETE FROM "FaqItem" WHERE "id" = $1', [id]);
  revalidatePublic(["/admin/faqs", "/en", "/de", "/en/faq", "/de/faq"]);
}

/* ==================== USERS (ADMIN ONLY) ==================== */

const createStaffSchema = z.object({
  name: z.string().trim().min(2, "Enter a full name."),
  email: z.string().trim().email("Enter a valid email."),
  password: z.string().min(8, "Password must be at least 8 characters."),
  role: z.enum(["ADMIN", "EDITOR"]),
});

export async function createStaffUserAction(_, formData) {
  await requireAdminActionSession();

  const parsed = createStaffSchema.safeParse({
    name: String(formData.get("name") ?? ""),
    email: String(formData.get("email") ?? "").toLowerCase(),
    password: String(formData.get("password") ?? ""),
    role: String(formData.get("role") ?? "EDITOR"),
  });

  if (!parsed.success) {
    return { success: false, message: parsed.error.issues[0]?.message ?? "Invalid user fields." };
  }

  const d = parsed.data;
  const passwordHash = await bcrypt.hash(d.password, 10);

  try {
    await query(
      `
        INSERT INTO "User" (
          "id", "name", "email", "passwordHash", "locale", "isActive", "role", "createdAt", "updatedAt"
        )
        VALUES ($1, $2, $3, $4, 'en', true, $5::"UserRole", NOW(), NOW())
      `,
      [crypto.randomUUID(), d.name, d.email, passwordHash, d.role]
    );
  } catch (error) {
    if (error?.code === "23505") {
      return { success: false, message: "A user with this email already exists." };
    }
    throw error;
  }

  revalidatePath("/admin/users/admins");
  revalidatePath("/admin");

  return { success: true, message: "Staff account created." };
}

export async function toggleUserActiveAction(formData) {
  const session = await requireAdminActionSession();

  const id = String(formData.get("id") ?? "");
  const nextActive = formData.get("nextActive") === "true";

  if (!id || id === session.user.id) {
    return;
  }

  await query('UPDATE "User" SET "isActive" = $2, "updatedAt" = NOW() WHERE "id" = $1', [id, nextActive]);
  revalidatePath("/admin/users/admins");
  revalidatePath("/admin/users/students");
  revalidatePath("/admin");
}

export async function updateStaffRoleAction(formData) {
  const session = await requireAdminActionSession();

  const id = String(formData.get("id") ?? "");
  const role = String(formData.get("role") ?? "");

  if (!id || id === session.user.id || (role !== "ADMIN" && role !== "EDITOR")) {
    return;
  }

  await query(
    'UPDATE "User" SET "role" = $2::"UserRole", "updatedAt" = NOW() WHERE "id" = $1 AND "role" IN (\'ADMIN\', \'EDITOR\')',
    [id, role]
  );
  revalidatePath("/admin/users/admins");
}
