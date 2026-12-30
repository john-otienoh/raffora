import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BlogArticlePage } from "@/components/public-pages";
import { articles, getArticle } from "@/lib/site-content";
import { pageMetadata, siteOrigin } from "@/lib/seo";

export function generateStaticParams() { return articles.map((article) => ({ slug: article.slug })); }

export function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  return params.then(({ slug }) => {
    const article = getArticle(slug);
    return article ? pageMetadata(article.title, article.excerpt, `/blog/${slug}/`) : {};
  });
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.excerpt,
    mainEntityOfPage: `${siteOrigin}/blog/${article.slug}/`,
    publisher: { "@type": "Organization", name: "Raffora" }
  };
  return <><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} /><BlogArticlePage article={article} /></>;
}
