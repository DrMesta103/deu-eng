import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteShell } from "@/components/site/site-shell";
import { getPublicPostBySlug } from "@/lib/public-data";
import { getLandingContent, isSupportedLocale } from "@/lib/site-data";

export const dynamic = "force-dynamic";

export default async function BlogDetailPage({ params }) {
  const { locale, slug } = await params;

  if (!isSupportedLocale(locale)) {
    notFound();
  }

  const content = getLandingContent(locale);
  const post = await getPublicPostBySlug(locale, slug);

  if (!post) {
    notFound();
  }

  const isHtmlBody = /<[a-z][\s\S]*>/i.test(post.body ?? "");

  return (
    <SiteShell locale={locale} content={content}>
      <article className="mx-auto max-w-4xl px-6 py-16">
        <Link href={`/${locale}/blog`} className="text-sm font-semibold text-brand-purple">
          {locale === "de" ? "Zurueck zum Blog" : "Back to blog"}
        </Link>
        <div className="mt-6 inline-flex rounded-full bg-brand-purple/10 px-4 py-2 text-sm font-semibold text-brand-purple">
          {post.tag}
        </div>
        <h1 className="mt-6 text-4xl font-bold text-brand-dark">{post.title}</h1>
        <div className="mt-4 text-sm text-gray-500">{post.date}</div>
        <div className="mt-10 rounded-3xl bg-white p-10 text-lg leading-8 text-gray-700 shadow-sm ring-1 ring-gray-100 [&_a]:text-brand-purple [&_a]:underline [&_blockquote]:my-4 [&_blockquote]:border-l-4 [&_blockquote]:border-brand-purple [&_blockquote]:pl-4 [&_blockquote]:italic [&_h2]:mt-6 [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:text-brand-dark [&_h3]:mt-4 [&_h3]:text-xl [&_h3]:font-bold [&_h3]:text-brand-dark [&_ol]:my-4 [&_ol]:list-decimal [&_ol]:pl-6 [&_p]:my-3 [&_ul]:my-4 [&_ul]:list-disc [&_ul]:pl-6">
          {isHtmlBody ? (
            <div dangerouslySetInnerHTML={{ __html: post.body }} />
          ) : (
            <p>{post.body}</p>
          )}
        </div>
      </article>
    </SiteShell>
  );
}
