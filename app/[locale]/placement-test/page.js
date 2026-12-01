import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteShell } from "@/components/site/site-shell";
import { PlacementTestForm } from "@/components/site/placement-test-form";
import { getPublicCourses } from "@/lib/public-data";
import { getLandingContent, isSupportedLocale } from "@/lib/site-data";

export const dynamic = "force-dynamic";

export default async function PlacementTestPage({ params }) {
  const { locale } = await params;

  if (!isSupportedLocale(locale)) {
    notFound();
  }

  const content = getLandingContent(locale);
  const courses = await getPublicCourses(locale);
  const { shared, navigation } = content;

  return (
    <SiteShell locale={locale} content={content}>
      <section className="mx-auto max-w-5xl px-6 py-16">
        <Link href={`/${locale}`} className="text-sm font-semibold text-brand-purple">
          {navigation.homeLabel}
        </Link>
        <div className="mt-6 grid gap-10 md:grid-cols-2">
          <div>
            <h1 className="text-4xl font-bold text-brand-dark">{shared.placementTitle}</h1>
            <p className="mt-4 text-gray-600">{shared.placementIntro}</p>
          </div>
          <PlacementTestForm locale={locale} courses={courses} shared={shared} />
        </div>
      </section>
    </SiteShell>
  );
}
