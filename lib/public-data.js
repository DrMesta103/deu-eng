import { query } from "@/lib/db";
import { getLandingContent } from "@/lib/site-data";

const postTagClasses = [
  "bg-purple-100 text-brand-purple",
  "bg-yellow-100 text-yellow-800",
  "bg-green-100 text-green-800",
];

function formatPostDate(dateValue, locale) {
  if (!dateValue) {
    return "";
  }

  return new Intl.DateTimeFormat(locale === "de" ? "de-DE" : "en-US", {
    month: "short",
    day: "2-digit",
    year: "numeric",
  }).format(new Date(dateValue));
}

function mapCourseRow(row, locale) {
  const isDe = locale === "de";

  return {
    slug: row.slug,
    level: row.level,
    price: row.price,
    imageUrl: row.imageUrl ?? null,
    title: isDe ? row.titleDe : row.titleEn,
    summary: isDe ? row.summaryDe : row.summaryEn,
    body: isDe ? row.bodyDe : row.bodyEn,
  };
}

function mapTeacherRow(row, locale) {
  const isDe = locale === "de";

  return {
    slug: row.slug,
    image: row.imageUrl || "/images/teacher-sarah.jpg",
    flag: row.flagCode || "AT",
    country: (isDe ? row.nationalityDe : row.nationalityEn) || "Austria",
    name: isDe ? row.nameDe : row.nameEn,
    title: isDe ? row.titleDe : row.titleEn,
    description: isDe ? row.bioDe : row.bioEn,
  };
}

function mapPostRow(row, locale, index = 0) {
  const isDe = locale === "de";

  return {
    slug: row.slug,
    image: row.coverImageUrl || "/images/blog-articles.jpg",
    tag: isDe ? row.categoryDe : row.categoryEn,
    tagClass: postTagClasses[index % postTagClasses.length],
    title: isDe ? row.titleDe : row.titleEn,
    excerpt: isDe ? row.excerptDe : row.excerptEn,
    body: isDe ? row.bodyDe : row.bodyEn,
    date: formatPostDate(row.publishedAt ?? row.createdAt, locale),
  };
}

export async function getPublicCourses(locale) {
  try {
    const result = await query(
      `
        SELECT "slug", "level", "price", "imageUrl", "titleEn", "titleDe", "summaryEn", "summaryDe", "bodyEn", "bodyDe"
        FROM "Course"
        WHERE "status" = 'PUBLISHED'
        ORDER BY "sortOrder" ASC, "createdAt" ASC
      `
    );

    if (result.rows.length > 0) {
      return result.rows.map((row) => mapCourseRow(row, locale));
    }
  } catch (error) {
    console.error("Failed to load courses from database", error);
  }

  return getLandingContent(locale).courses;
}

export async function getPublicCourseBySlug(locale, slug) {
  try {
    const result = await query(
      `
        SELECT "slug", "level", "price", "imageUrl", "titleEn", "titleDe", "summaryEn", "summaryDe", "bodyEn", "bodyDe"
        FROM "Course"
        WHERE "slug" = $1 AND "status" = 'PUBLISHED'
        LIMIT 1
      `,
      [slug]
    );

    if (result.rows[0]) {
      return mapCourseRow(result.rows[0], locale);
    }

    const countResult = await query('SELECT COUNT(*)::int AS count FROM "Course" WHERE "status" = \'PUBLISHED\'');
    if ((countResult.rows[0]?.count ?? 0) > 0) {
      return null;
    }
  } catch (error) {
    console.error("Failed to load course by slug from database", error);
  }

  return getLandingContent(locale).courses.find((course) => course.slug === slug) ?? null;
}

export async function getPublicTeachers(locale) {
  try {
    const result = await query(
      `
        SELECT "slug", "imageUrl", "flagCode", "nationalityEn", "nationalityDe", "nameEn", "nameDe", "titleEn", "titleDe", "bioEn", "bioDe"
        FROM "Teacher"
        WHERE "status" = 'PUBLISHED'
        ORDER BY "sortOrder" ASC, "createdAt" ASC
      `
    );

    if (result.rows.length > 0) {
      return result.rows.map((row) => mapTeacherRow(row, locale));
    }
  } catch (error) {
    console.error("Failed to load teachers from database", error);
  }

  return getLandingContent(locale).teachers;
}

export async function getPublicPosts(locale) {
  try {
    const result = await query(
      `
        SELECT "slug", "coverImageUrl", "categoryEn", "categoryDe", "publishedAt", "createdAt", "titleEn", "titleDe", "excerptEn", "excerptDe", "bodyEn", "bodyDe"
        FROM "Post"
        WHERE "status" = 'PUBLISHED'
        ORDER BY "publishedAt" DESC NULLS LAST, "createdAt" DESC
      `
    );

    if (result.rows.length > 0) {
      return result.rows.map((row, index) => mapPostRow(row, locale, index));
    }
  } catch (error) {
    console.error("Failed to load posts from database", error);
  }

  return getLandingContent(locale).blogPosts;
}

export async function getPublicPostBySlug(locale, slug) {
  try {
    const result = await query(
      `
        SELECT "slug", "coverImageUrl", "categoryEn", "categoryDe", "publishedAt", "createdAt", "titleEn", "titleDe", "excerptEn", "excerptDe", "bodyEn", "bodyDe"
        FROM "Post"
        WHERE "slug" = $1 AND "status" = 'PUBLISHED'
        LIMIT 1
      `,
      [slug]
    );

    if (result.rows[0]) {
      return mapPostRow(result.rows[0], locale, 0);
    }

    const countResult = await query('SELECT COUNT(*)::int AS count FROM "Post" WHERE "status" = \'PUBLISHED\'');
    if ((countResult.rows[0]?.count ?? 0) > 0) {
      return null;
    }
  } catch (error) {
    console.error("Failed to load post by slug from database", error);
  }

  return getLandingContent(locale).blogPosts.find((post) => post.slug === slug) ?? null;
}

export async function getPublicFaqItems(locale) {
  const isDe = locale === "de";

  try {
    const result = await query(
      `
        SELECT "key", "questionEn", "questionDe", "answerEn", "answerDe"
        FROM "FaqItem"
        WHERE "active" = true
        ORDER BY "sortOrder" ASC, "createdAt" ASC
      `
    );

    if (result.rows.length > 0) {
      return result.rows.map((row, index) => ({
        key: row.key,
        question: isDe ? row.questionDe : row.questionEn,
        answer: isDe ? row.answerDe : row.answerEn,
        open: index === 1,
      }));
    }
  } catch (error) {
    console.error("Failed to load FAQ items from database", error);
  }

  return getLandingContent(locale).faqItems;
}

export async function getPublicContactPageBlocks() {
  try {
    const result = await query(
      'SELECT "value" FROM "SiteSetting" WHERE "key" = $1 LIMIT 1',
      ["page_contact_content"]
    );
    const stored = result.rows[0]?.value;

    if (stored && Array.isArray(stored.blocks) && stored.blocks.length > 0) {
      return stored.blocks;
    }
  } catch (error) {
    console.error("Failed to load contact page content from SiteSetting", error);
  }

  return null;
}

export async function getPublicLandingContent(locale) {
  const base = getLandingContent(locale);
  const [courses, teachers, blogPosts, faqItems] = await Promise.all([
    getPublicCourses(locale),
    getPublicTeachers(locale),
    getPublicPosts(locale),
    getPublicFaqItems(locale),
  ]);

  return {
    ...base,
    courses,
    teachers,
    blogPosts,
    faqItems,
  };
}
