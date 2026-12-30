import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArticleView } from "@/components/article-view";
import { JsonLd } from "@/components/json-ld";
import { articles, getArticle } from "@/lib/articles";
import { articlePath } from "@/lib/routes";
import { articleJsonLd, breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return articles.map((article) => ({ slug: article.slug }));
}

type Params = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) return {};
  return pageMetadata({ title: article.title, description: article.excerpt, path: articlePath(slug), type: "article" });
}

export default async function ArticlePage({ params }: Params) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();
  const path = articlePath(article.slug);

  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", ...articleJsonLd(article, path) }} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          ...breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Insights", path: "/blog/" },
            { name: article.title, path }
          ])
        }}
      />
      <ArticleView article={article} />
    </>
  );
}
