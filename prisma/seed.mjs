import bcrypt from "bcryptjs";
import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { Client } from "pg";

function resolveDatabaseUrl() {
  const envLocalPath = path.join(process.cwd(), ".env.local");

  if (fs.existsSync(envLocalPath)) {
    const envLocal = fs.readFileSync(envLocalPath, "utf8");
    const match = envLocal.match(/^DATABASE_URL="?(.*?)"?$/m);

    if (match?.[1]) {
      return match[1];
    }
  }

  return process.env.DATABASE_URL ?? "postgresql://postgres:postgres@localhost:5433/academy_engel";
}

const connectionString = resolveDatabaseUrl();

const client = new Client({ connectionString });

async function ensureSchema() {
  await client.query(`
    DO $$
    BEGIN
      IF NOT EXISTS (
        SELECT 1
        FROM pg_enum e
        JOIN pg_type t ON e.enumtypid = t.oid
        WHERE t.typname = 'UserRole' AND e.enumlabel = 'STUDENT'
      ) THEN
        ALTER TYPE "UserRole" ADD VALUE 'STUDENT';
      END IF;
    END $$;
  `);

  await client.query('ALTER TABLE "User" ADD COLUMN IF NOT EXISTS "phone" TEXT');
  await client.query('ALTER TABLE "User" ADD COLUMN IF NOT EXISTS "locale" TEXT');
  await client.query('ALTER TABLE "User" ADD COLUMN IF NOT EXISTS "isActive" BOOLEAN NOT NULL DEFAULT true');
  await client.query('ALTER TABLE "User" ADD COLUMN IF NOT EXISTS "lastLoginAt" TIMESTAMP(3)');
}

async function upsertUser(user) {
  await client.query(
    `
      INSERT INTO "User" ("id", "name", "email", "passwordHash", "phone", "locale", "isActive", "lastLoginAt", "role", "createdAt", "updatedAt")
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9::"UserRole", NOW(), NOW())
      ON CONFLICT ("email")
      DO UPDATE SET
        "name" = EXCLUDED."name",
        "passwordHash" = EXCLUDED."passwordHash",
        "phone" = EXCLUDED."phone",
        "locale" = EXCLUDED."locale",
        "isActive" = EXCLUDED."isActive",
        "role" = EXCLUDED."role",
        "updatedAt" = NOW()
    `,
    [crypto.randomUUID(), user.name, user.email, user.passwordHash, user.phone, user.locale, user.isActive, user.lastLoginAt, user.role]
  );
}

async function upsertCourse(course) {
  await client.query(
    `
      INSERT INTO "Course" (
        "id", "slug", "level", "price", "imageUrl", "status", "sortOrder",
        "titleEn", "titleDe", "summaryEn", "summaryDe", "bodyEn", "bodyDe",
        "createdAt", "updatedAt"
      )
      VALUES ($1, $2, $3, $4, $5, 'PUBLISHED'::"ContentStatus", $6, $7, $8, $9, $10, $11, $12, NOW(), NOW())
      ON CONFLICT ("slug")
      DO UPDATE SET
        "level" = EXCLUDED."level",
        "price" = EXCLUDED."price",
        "imageUrl" = EXCLUDED."imageUrl",
        "status" = EXCLUDED."status",
        "sortOrder" = EXCLUDED."sortOrder",
        "titleEn" = EXCLUDED."titleEn",
        "titleDe" = EXCLUDED."titleDe",
        "summaryEn" = EXCLUDED."summaryEn",
        "summaryDe" = EXCLUDED."summaryDe",
        "bodyEn" = EXCLUDED."bodyEn",
        "bodyDe" = EXCLUDED."bodyDe",
        "updatedAt" = NOW()
    `,
    [
      crypto.randomUUID(),
      course.slug,
      course.level,
      course.price,
      course.imageUrl ?? null,
      course.sortOrder,
      course.titleEn,
      course.titleDe,
      course.summaryEn,
      course.summaryDe,
      course.bodyEn,
      course.bodyDe,
    ]
  );
}

async function upsertTeacher(teacher) {
  await client.query(
    `
      INSERT INTO "Teacher" (
        "id", "slug", "imageUrl", "flagCode", "nationalityEn", "nationalityDe",
        "status", "sortOrder", "nameEn", "nameDe", "titleEn", "titleDe", "bioEn", "bioDe",
        "createdAt", "updatedAt"
      )
      VALUES ($1, $2, $3, $4, $5, $6, 'PUBLISHED'::"ContentStatus", $7, $8, $9, $10, $11, $12, $13, NOW(), NOW())
      ON CONFLICT ("slug")
      DO UPDATE SET
        "imageUrl" = EXCLUDED."imageUrl",
        "flagCode" = EXCLUDED."flagCode",
        "nationalityEn" = EXCLUDED."nationalityEn",
        "nationalityDe" = EXCLUDED."nationalityDe",
        "status" = EXCLUDED."status",
        "sortOrder" = EXCLUDED."sortOrder",
        "nameEn" = EXCLUDED."nameEn",
        "nameDe" = EXCLUDED."nameDe",
        "titleEn" = EXCLUDED."titleEn",
        "titleDe" = EXCLUDED."titleDe",
        "bioEn" = EXCLUDED."bioEn",
        "bioDe" = EXCLUDED."bioDe",
        "updatedAt" = NOW()
    `,
    [
      crypto.randomUUID(),
      teacher.slug,
      teacher.imageUrl,
      teacher.flagCode,
      teacher.nationalityEn,
      teacher.nationalityDe,
      teacher.sortOrder,
      teacher.nameEn,
      teacher.nameDe,
      teacher.titleEn,
      teacher.titleDe,
      teacher.bioEn,
      teacher.bioDe,
    ]
  );
}

async function upsertPost(post) {
  await client.query(
    `
      INSERT INTO "Post" (
        "id", "slug", "coverImageUrl", "categoryEn", "categoryDe", "status", "publishedAt",
        "titleEn", "titleDe", "excerptEn", "excerptDe", "bodyEn", "bodyDe",
        "createdAt", "updatedAt"
      )
      VALUES ($1, $2, $3, $4, $5, 'PUBLISHED'::"ContentStatus", $6, $7, $8, $9, $10, $11, $12, NOW(), NOW())
      ON CONFLICT ("slug")
      DO UPDATE SET
        "coverImageUrl" = EXCLUDED."coverImageUrl",
        "categoryEn" = EXCLUDED."categoryEn",
        "categoryDe" = EXCLUDED."categoryDe",
        "status" = EXCLUDED."status",
        "publishedAt" = EXCLUDED."publishedAt",
        "titleEn" = EXCLUDED."titleEn",
        "titleDe" = EXCLUDED."titleDe",
        "excerptEn" = EXCLUDED."excerptEn",
        "excerptDe" = EXCLUDED."excerptDe",
        "bodyEn" = EXCLUDED."bodyEn",
        "bodyDe" = EXCLUDED."bodyDe",
        "updatedAt" = NOW()
    `,
    [
      crypto.randomUUID(),
      post.slug,
      post.coverImageUrl,
      post.categoryEn,
      post.categoryDe,
      post.publishedAt,
      post.titleEn,
      post.titleDe,
      post.excerptEn,
      post.excerptDe,
      post.bodyEn,
      post.bodyDe,
    ]
  );
}

async function upsertFaq(faq) {
  await client.query(
    `
      INSERT INTO "FaqItem" (
        "id", "key", "sortOrder", "questionEn", "questionDe", "answerEn", "answerDe", "active",
        "createdAt", "updatedAt"
      )
      VALUES ($1, $2, $3, $4, $5, $6, $7, true, NOW(), NOW())
      ON CONFLICT ("key")
      DO UPDATE SET
        "sortOrder" = EXCLUDED."sortOrder",
        "questionEn" = EXCLUDED."questionEn",
        "questionDe" = EXCLUDED."questionDe",
        "answerEn" = EXCLUDED."answerEn",
        "answerDe" = EXCLUDED."answerDe",
        "active" = EXCLUDED."active",
        "updatedAt" = NOW()
    `,
    [
      crypto.randomUUID(),
      faq.key,
      faq.sortOrder,
      faq.questionEn,
      faq.questionDe,
      faq.answerEn,
      faq.answerDe,
    ]
  );
}

async function main() {
  const adminEmail = process.env.ADMIN_EMAIL ?? "admin@engel-akademie.at";
  const adminPassword = process.env.ADMIN_PASSWORD ?? "Admin12345!";

  await client.connect();
  await ensureSchema();

  const users = [
    {
      name: "Default Admin",
      email: adminEmail,
      passwordHash: await bcrypt.hash(adminPassword, 10),
      phone: "+43 660 100 1000",
      locale: "en",
      isActive: true,
      lastLoginAt: null,
      role: "ADMIN",
    },
    {
      name: "Content Editor",
      email: "editor@engel-akademie.at",
      passwordHash: await bcrypt.hash("Editor123!", 10),
      phone: "+43 660 100 1003",
      locale: "en",
      isActive: true,
      lastLoginAt: null,
      role: "EDITOR",
    },
    {
      name: "Elena Petrova",
      email: "elena.student@engel-akademie.at",
      passwordHash: await bcrypt.hash("Student123!", 10),
      phone: "+43 660 100 1001",
      locale: "en",
      isActive: true,
      lastLoginAt: null,
      role: "STUDENT",
    },
    {
      name: "Omid Rahimi",
      email: "omid.student@engel-akademie.at",
      passwordHash: await bcrypt.hash("Student123!", 10),
      phone: "+43 660 100 1002",
      locale: "de",
      isActive: true,
      lastLoginAt: null,
      role: "STUDENT",
    },
  ];

  for (const user of users) {
    await upsertUser(user);
  }

  const courses = [
    {
      slug: "beginner-a1",
      level: "A1",
      price: "EUR 199",
      sortOrder: 1,
      titleEn: "Beginner",
      titleDe: "Anfaenger",
      summaryEn: "Learn to introduce yourself and navigate daily life.",
      summaryDe: "Lerne, dich vorzustellen und den Alltag sicher zu meistern.",
      bodyEn: "This level builds your first practical German habits, from greetings and introductions to shopping, transport, and simple conversations in Austria.",
      bodyDe: "Dieses Niveau vermittelt dir die ersten praktischen Gewohnheiten auf Deutsch: Begruessungen, Vorstellen, Einkaufen, Verkehr und einfache Gespraeche in Oesterreich.",
    },
    {
      slug: "intermediate-b1",
      level: "B1",
      price: "EUR 249",
      sortOrder: 2,
      titleEn: "Intermediate",
      titleDe: "Mittelstufe",
      summaryEn: "Master complex conversations and prepare for work.",
      summaryDe: "Fuehre komplexere Gespraeche und bereite dich auf den Beruf vor.",
      bodyEn: "The B1 track strengthens confidence in discussions, emails, workplace communication, and everyday situations that require more independent speaking.",
      bodyDe: "Der B1-Kurs staerkt deine Sicherheit in Gespraechen, E-Mails, Arbeitskontexten und Alltagssituationen, in denen eigenstaendiges Sprechen gefragt ist.",
    },
    {
      slug: "advanced-c1",
      level: "C1",
      price: "EUR 299",
      sortOrder: 3,
      titleEn: "Advanced",
      titleDe: "Fortgeschritten",
      summaryEn: "Speak fluently in academic and business environments.",
      summaryDe: "Sprich fliessend im akademischen und beruflichen Umfeld.",
      bodyEn: "Designed for ambitious learners who need strong precision, persuasive speaking, and advanced comprehension for study, exams, and professional settings.",
      bodyDe: "Fuer ambitionierte Lernende, die Praezision, ueberzeugendes Sprechen und fortgeschrittenes Verstaendnis fuer Studium, Pruefungen und Karriere brauchen.",
    },
  ];

  for (const course of courses) {
    await upsertCourse(course);
  }

  const teachers = [
    {
      slug: "sarah-mueller",
      imageUrl: "/images/teacher-sarah.jpg",
      flagCode: "AT",
      nationalityEn: "Austria",
      nationalityDe: "Oesterreich",
      sortOrder: 1,
      nameEn: "Sarah Mueller",
      nameDe: "Sarah Mueller",
      titleEn: "Goethe Examiner",
      titleDe: "Goethe-Prueferin",
      bioEn: "Specializes in B2-C1 exam preparation with 10 years of experience.",
      bioDe: "Spezialisiert auf B2-C1 Pruefungsvorbereitung mit 10 Jahren Erfahrung.",
    },
    {
      slug: "lukas-weber",
      imageUrl: "/images/teacher-lukas.jpg",
      flagCode: "DE",
      nationalityEn: "Germany",
      nationalityDe: "Germany",
      sortOrder: 2,
      nameEn: "Lukas Weber",
      nameDe: "Lukas Weber",
      titleEn: "A1-A2 Specialist",
      titleDe: "A1-A2 Spezialist",
      bioEn: "Makes learning grammar fun and engaging for absolute beginners.",
      bioDe: "Macht Grammatik fuer absolute Anfaenger verstaendlich und motivierend.",
    },
    {
      slug: "anna-schmidt",
      imageUrl: "/images/teacher-anna.jpg",
      flagCode: "AT",
      nationalityEn: "Austria",
      nationalityDe: "Oesterreich",
      sortOrder: 3,
      nameEn: "Anna Schmidt",
      nameDe: "Anna Schmidt",
      titleEn: "Business German",
      titleDe: "Wirtschaftsdeutsch",
      bioEn: "Helps professionals integrate into the DACH corporate world.",
      bioDe: "Unterstuetzt Fachkraefte beim Einstieg in die DACH-Unternehmenswelt.",
    },
    {
      slug: "felix-bauer",
      imageUrl: "/images/teacher-felix.jpg",
      flagCode: "DE",
      nationalityEn: "Germany",
      nationalityDe: "Germany",
      sortOrder: 4,
      nameEn: "Felix Bauer",
      nameDe: "Felix Bauer",
      titleEn: "Conversation Coach",
      titleDe: "Konversationstrainer",
      bioEn: "Focuses on pronunciation and speaking confidence.",
      bioDe: "Fokussiert auf Aussprache und sicheres freies Sprechen.",
    },
  ];

  for (const teacher of teachers) {
    await upsertTeacher(teacher);
  }

  const posts = [
    {
      slug: "german-articles-hacks",
      coverImageUrl: "/images/blog-articles.jpg",
      categoryEn: "Study Tips",
      categoryDe: "Lerntipps",
      publishedAt: new Date("2026-10-12T10:00:00Z"),
      titleEn: "5 Hacks to Remember German Articles",
      titleDe: "5 Tricks, um deutsche Artikel besser zu behalten",
      excerptEn: "Struggling with noun genders? These simple tricks will save you hours of memorization.",
      excerptDe: "Du kaempfst mit Nomen und Artikeln? Diese einfachen Methoden sparen dir viel Auswendiglernen.",
      bodyEn: "This article explains practical memory systems, pattern recognition, and routine-building strategies to make article memorization less random and more systematic.",
      bodyDe: "Dieser Beitrag zeigt praktische Merkhilfen, Mustererkennung und Routinen, mit denen sich Artikel systematischer und nachhaltiger lernen lassen.",
    },
    {
      slug: "meldezettel-vienna",
      coverImageUrl: "/images/blog-austria.jpg",
      categoryEn: "Life in Austria",
      categoryDe: "Leben in Oesterreich",
      publishedAt: new Date("2026-10-05T10:00:00Z"),
      titleEn: "How to Register Your Address in Vienna",
      titleDe: "So meldest du deinen Wohnsitz in Wien an",
      excerptEn: "A step-by-step guide to navigating Austrian bureaucracy as a new student or expat.",
      excerptDe: "Eine Schritt-fuer-Schritt-Anleitung fuer neue Studierende und Expats in Oesterreich.",
      bodyEn: "We break down the registration process, required documents, timing expectations, and the common mistakes international students make during the first week in Vienna.",
      bodyDe: "Wir erklaeren den Ablauf, die noetigen Unterlagen, typische Fristen und die haeufigsten Fehler bei der ersten Anmeldung in Wien.",
    },
    {
      slug: "osd-vs-goethe",
      coverImageUrl: "/images/blog-exams.jpg",
      categoryEn: "Exams",
      categoryDe: "Pruefungen",
      publishedAt: new Date("2026-09-28T10:00:00Z"),
      titleEn: "OeSD vs. Goethe: Which German Exam Should You Take?",
      titleDe: "OeSD oder Goethe: Welche Deutschpruefung passt zu dir?",
      excerptEn: "Comparing the two most popular German proficiency certificates and helping you choose.",
      excerptDe: "Ein Vergleich der beliebtesten Deutschzertifikate und eine Hilfe bei deiner Entscheidung.",
      bodyEn: "Choosing between OeSD and Goethe depends on your goals, destination, and exam style preference. This guide compares structure, recognition, and preparation strategy.",
      bodyDe: "Ob OeSD oder Goethe besser passt, haengt von deinem Ziel, deinem Wohnort und deinem bevorzugten Pruefungsstil ab. Dieser Leitfaden vergleicht Anerkennung, Struktur und Vorbereitung.",
    },
  ];

  for (const post of posts) {
    await upsertPost(post);
  }

  const faqs = [
    {
      key: "faq-level",
      sortOrder: 1,
      questionEn: "How do I know which level to choose?",
      questionDe: "Wie finde ich das richtige Niveau?",
      answerEn: "We offer a free 10-minute online placement test. Once completed, our system will recommend the best course for your current proficiency level.",
      answerDe: "Wir bieten einen kostenlosen Online-Einstufungstest in nur 10 Minuten an. Danach empfehlen wir automatisch den passenden Kurs fuer dein aktuelles Sprachniveau.",
    },
    {
      key: "faq-format",
      sortOrder: 2,
      questionEn: "Are the classes online or in-person?",
      questionDe: "Sind die Kurse online oder vor Ort?",
      answerEn: "We offer both. You can join our campus in Vienna or participate in highly interactive live online classes from anywhere in the world.",
      answerDe: "Beides. Du kannst unseren Standort in Wien besuchen oder an interaktiven Live-Online-Kursen von ueberall auf der Welt teilnehmen.",
    },
    {
      key: "faq-certificates",
      sortOrder: 3,
      questionEn: "Do you provide certificates after completion?",
      questionDe: "Bekomme ich nach Abschluss ein Zertifikat?",
      answerEn: "Yes. You receive a certificate of attendance, and we also prepare you for official OeSD and Goethe exams.",
      answerDe: "Ja. Du erhaeltst ein Teilnahmezertifikat. Ausserdem bereiten wir dich gezielt auf offizielle OeSD- und Goethe-Pruefungen vor.",
    },
  ];

  for (const faq of faqs) {
    await upsertFaq(faq);
  }

  console.log(`Seeded admin (${adminEmail}), courses (${courses.length}), teachers (${teachers.length}), posts (${posts.length}), and FAQs (${faqs.length}).`);
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await client.end();
  });
