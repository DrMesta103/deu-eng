import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteShell } from "@/components/site/site-shell";
import { ContactPageView } from "@/components/site/contact-page-view";
import { getPublicContactPageBlocks } from "@/lib/public-data";
import { getLandingContent, isSupportedLocale } from "@/lib/site-data";

export const dynamic = "force-dynamic";

export default async function ContactPage({ params }) {
  const { locale } = await params;

  if (!isSupportedLocale(locale)) {
    notFound();
  }

  const [content, blocks] = await Promise.all([
    Promise.resolve(getLandingContent(locale)),
    getPublicContactPageBlocks(),
  ]);
  const { contact, shared, navigation } = content;

  return (
    <SiteShell locale={locale} content={content}>
      <section className="py-6">
        <div className="site-container">
          <Link href={`/${locale}`} className="text-sm font-semibold text-brand-purple">
            {navigation.homeLabel}
          </Link>
        </div>
        <div className="mt-4">
          <ContactPageView locale={locale} contact={contact} shared={shared} blocks={blocks} />
        </div>
      </section>
    </SiteShell>
  );
}
