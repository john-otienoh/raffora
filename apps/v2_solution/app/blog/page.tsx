import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { ArrowIcon } from "@/components/icons";
import { JsonLd } from "@/components/json-ld";
import { Breadcrumbs, CtaBand, PageHero, SectionHead } from "@/components/primitives";
import { articles } from "@/lib/articles";
import { creditLine, photoForArticle } from "@/lib/media";
import { articlePath } from "@/lib/routes";
import { blogJsonLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Insights",
  description:
    "Practical articles for event organisers on event operations, registration, fundraising, auctions, AGMs and audience participation.",
  path: "/blog/"
});

// Featured article: the AGM guide.
const featuredSlug = "making-annual-general-meetings-more-engaging";
const tones = ["sky", "mint", "sun"] as const;

function ArticleCard({ slug, index }: { slug: string; index: number }) {
  const article = articles.find((item) => item.slug === slug);
  if (!article) return null;
  const photo = photoForArticle(article.slug);
  const tone = tones[index % tones.length];
  return (
    <article className="article-card">
      <div className="article-card__media">
        <Image src={photo.src} width={photo.width} height={photo.height} alt="" sizes="(max-width: 720px) 100vw, (max-width: 1279px) 50vw, 33vw" />
        <span className="article-card__credit">{creditLine(photo)}</span>
      </div>
      <div className="article-card__body">
        <p className="article-card__meta">
          <span className={`tile tile--${tone}`} aria-hidden="true">
            <Check strokeWidth={2} />
          </span>
          {article.category} · {article.readMinutes} min read
        </p>
        <h3>{article.title}</h3>
        <p>{article.excerpt}</p>
        <Link href={articlePath(article.slug)} className="text-link">
          Read article <ArrowRight aria-hidden="true" className="icon-arrow" strokeWidth={1.75} />
        </Link>
      </div>
    </article>
  );
}

export default function BlogIndexPage() {
  const featured = articles.find((article) => article.slug === featuredSlug) ?? articles[0];
  const featuredPhoto = photoForArticle(featured.slug);

  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", ...blogJsonLd() }} />

      <div className="container">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Insights" }]} />
      </div>

      <PageHero
        tone="light"
        titleId="page-title"
        eyebrow="Raffora Insights"
        title="Notes for the people who run events."
        lead="Practical articles on event operations, registration, fundraising, auctions, AGMs and audience participation. Each one ends with a checklist you can use."
      />

      <section className="section" aria-labelledby="featured-title">
        <div className="container">
          <h2 id="featured-title" className="sr-only">
            Featured article
          </h2>
          <article className="featured">
            <figure className="media-figure">
              <div className="media-figure__frame">
                <Image src={featuredPhoto.src} width={featuredPhoto.width} height={featuredPhoto.height} alt={featuredPhoto.alt} priority sizes="(max-width: 960px) 100vw, 640px" />
              </div>
              <figcaption className="credit">{creditLine(featuredPhoto)}</figcaption>
            </figure>
            <div className="featured__copy">
              <p className="article-card__meta">
                {featured.category} · {featured.readMinutes} min read
              </p>
              <h3 className="featured__title">
                <Link href={articlePath(featured.slug)}>{featured.title}</Link>
              </h3>
              <p>{featured.standfirst}</p>
              <Link href={articlePath(featured.slug)} className="button button--primary">
                Read article <ArrowIcon />
              </Link>
            </div>
          </article>
        </div>
      </section>

      <section className="section section--ice" aria-labelledby="all-title">
        <div className="container">
          <SectionHead id="all-title" title="All six articles" lead="Each article links to the product or format it relates to, and to the articles on the same topic." />
          <div className="article-grid">
            {articles.map((article, index) => (
              <ArticleCard key={article.slug} slug={article.slug} index={index} />
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        id="blog-cta"
        title="Turn the reading into a plan for your event."
        lead="If one of these articles matches your event, talk to us about the set-up. We will start with the workflow, not the software."
        primary={{ label: "Talk to our team", href: "/contact/" }}
        secondary={{ label: "Explore products", href: "/products/" }}
      />
    </>
  );
}
