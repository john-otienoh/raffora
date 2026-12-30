import Image from "next/image";
import Link from "next/link";
import { ArrowIcon } from "@/components/icons";
import { Breadcrumbs, Checklist, RelatedLinks } from "@/components/primitives";
import { ReadingProgress, ShareButton } from "@/components/small-actions";
import { articles, type Article } from "@/lib/articles";
import { creditLine, photoForArticle } from "@/lib/media";
import { articlePath } from "@/lib/routes";

export function slugifyHeading(text: string) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

const BODY_ID = "article-body";

export function ArticleView({ article }: { article: Article }) {
  const photo = photoForArticle(article.slug);
  const headings = [
    ...article.sections.map((section) => ({ id: slugifyHeading(section.heading), label: section.heading })),
    { id: slugifyHeading(article.checklist.title), label: article.checklist.title }
  ];

  const relatedArticles = article.related
    .map((slug) => articles.find((item) => item.slug === slug))
    .filter((item): item is Article => Boolean(item))
    .map((item) => ({ label: item.title, href: articlePath(item.slug), text: item.excerpt }));

  const body = article.sections.map((section, index) => (
    <div key={section.heading}>
      <section className="article-section" aria-labelledby={slugifyHeading(section.heading)} data-reveal>
        <h2 id={slugifyHeading(section.heading)}>{section.heading}</h2>
        {section.paragraphs.map((paragraph) => (
          <p key={paragraph.slice(0, 40)}>{paragraph}</p>
        ))}
      </section>
      {index === 1 && article.pullQuote ? (
        <blockquote className="pull-quote" data-reveal>
          <p>{article.pullQuote}</p>
        </blockquote>
      ) : null}
    </div>
  ));

  return (
    <>
      <ReadingProgress targetId={BODY_ID} />

      <div className="container">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Insights", href: "/blog/" },
            { label: article.title }
          ]}
        />
      </div>

      <header className="article-hero">
        <div className="container article-hero__inner">
          <p className="article-hero__meta">
            <span>{article.category}</span>
            <span aria-hidden="true">·</span>
            <span>{article.readMinutes} min read</span>
          </p>
          <h1 className="article-hero__title">{article.title}</h1>
          <p className="article-hero__standfirst">{article.standfirst}</p>
          <div className="article-hero__share">
            <ShareButton title={article.title} />
          </div>
        </div>
      </header>

      <div className="container article-figure">
        <figure className="media-figure media-figure--wide">
          <div className="media-figure__frame">
            <Image
              src={photo.src}
              width={photo.width}
              height={photo.height}
              alt={photo.alt}
              priority
              sizes="(max-width: 1100px) 100vw, 1100px"
            />
          </div>
          <figcaption className="credit">{creditLine(photo)}</figcaption>
        </figure>
      </div>

      <div className={`container article-layout${article.toc ? " article-layout--toc" : ""}`}>
        {article.toc ? (
          <nav className="article-toc" aria-labelledby="toc-title">
            <p id="toc-title" className="article-toc__title">
              On this page
            </p>
            <ol>
              {headings.map((heading) => (
                <li key={heading.id}>
                  <a href={`#${heading.id}`}>{heading.label}</a>
                </li>
              ))}
            </ol>
          </nav>
        ) : null}

        <div id={BODY_ID} className="article-body">
          {body}

          <section className="article-section article-checklist" aria-labelledby={slugifyHeading(article.checklist.title)} data-reveal>
            <h2 id={slugifyHeading(article.checklist.title)}>{article.checklist.title}</h2>
            <Checklist items={article.checklist.items} label={article.checklist.title} />
          </section>

          <aside className="article-cta" aria-labelledby="article-cta-title" data-reveal>
            <h2 id="article-cta-title">{article.cta.title}</h2>
            <p>{article.cta.body}</p>
            <div className="article-cta__actions">
              <Link href={article.cta.href} className="button button--sun">
                {article.cta.label} <ArrowIcon />
              </Link>
              <Link href="/contact/" className="button button--ghost-light">
                Talk to our team
              </Link>
            </div>
          </aside>
        </div>
      </div>

      <RelatedLinks id="related-articles" title="Keep reading" items={relatedArticles} />
    </>
  );
}
