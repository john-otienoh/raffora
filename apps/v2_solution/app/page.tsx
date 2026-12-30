import { ArrowRight, Check } from "lucide-react";
import type { CSSProperties } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { IconTile } from "@/components/icon-tile";
import { JsonLd } from "@/components/json-ld";
import { Marquee } from "@/components/marquee";
import { CheckMark, CtaBand, DemoPlaceholder, FaqSection } from "@/components/primitives";
import { TrustedLogos } from "@/components/trusted-logos";
import { UseCaseTabs, type UseCase } from "@/components/use-case-tabs";
import { articles } from "@/lib/articles";
import { creditLine, photoForArticle, photos } from "@/lib/media";
import { productMenu, solutionIcons } from "@/lib/navigation";
import { articlePath, solutionPath } from "@/lib/routes";
import { faqJsonLd, socialImage } from "@/lib/seo";
import { getSolution } from "@/lib/solutions";

export const metadata: Metadata = {
  title: { absolute: "Raffora | Connected event technology for organisers" },
  description:
    "Raffora brings event management, ticketing and registration, fundraising, auctions, raffles and prize draws, and audience engagement into one platform.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Raffora | Connected event technology for organisers",
    description:
      "Raffora brings event management, ticketing and registration, fundraising, auctions, raffles and prize draws, and audience engagement into one platform.",
    url: "/",
    images: [socialImage]
  },
  twitter: { card: "summary_large_image", images: [socialImage.url] }
};

const faqs = [
  {
    question: "Can I run a live prize draw with Raffora?",
    answer:
      "Yes. Import participants and ticket numbers, configure prizes and rounds, run the draw with a separate audience display, then review and export the results."
  },
  {
    question: "Can attendees register and check in on Raffora?",
    answer:
      "Yes. Event registration pages, digital tickets with QR codes and event-day check-in are part of the platform. Our team can set them up for your event."
  },
  {
    question: "Can Raffora take payments?",
    answer:
      "Payment options depend on the integrations enabled for your event. Talk to our team before you ask anyone to pay online."
  },
  {
    question: "Does Raffora replace formal AGM voting or quorum?",
    answer:
      "No. Raffora does not provide formal voting, proxy, quorum or resolution management. A formal meeting still follows your governing documents and applicable law."
  }
];

const workflow = [
  { icon: "ClipboardList", title: "Set up", body: "Create the event with its details, branding and status." },
  { icon: "Ticket", title: "Register", body: "Publish registration, import the people list and issue digital tickets." },
  { icon: "Users", title: "Take part", body: "Run the programme, check people in and open the audience activities." },
  { icon: "MessageSquare", title: "Engage", body: "Show prompts, questions and results on the event display." },
  { icon: "BarChart3", title: "Review", body: "Export attendance, draw and activity records for the report." }
];

const checks = [
  "Draw records use a SHA-256 record chain, so edits to stored records can be detected when the chain is checked.",
  "Event, draw and attendee records can be exported as CSV or Excel.",
  "The audience display shows the draw without the operator's participant list.",
  "The record chain is not independent auditing or certification.",
  "Organisers set the draw rules and check the legal and event requirements that apply."
];

const evidence = [
  {
    src: "/images/evidence/acea-christmas-raffle.webp",
    width: 720,
    height: 497,
    alt: "Raffle winner display at the ACEA Christmas Raffle, showing ticket 290",
    caption: "ACEA Christmas raffle winner display: ticket 290 and a Safaricom airtime prize worth KES 10,000."
  },
  {
    src: "/images/evidence/almasi-awards.webp",
    width: 960,
    height: 1280,
    alt: "Almasi Annual Awards Ceremony closing screen thanking attendees",
    caption: "Closing screen for the Almasi Annual Awards Ceremony, stating that proceeds go to Skyward Foundation."
  },
  {
    src: "/images/evidence/kaao-agm-raffle.webp",
    width: 2048,
    height: 1365,
    alt: "KAAO AGM 2026 raffle winner display showing ticket 29",
    caption: "KAAO AGM 2026 raffle winner display: ticket 29 and a Skyward ticket to Mombasa."
  }
];

const articleTones = ["sky", "mint", "sun"] as const;

function reveal(index: number): CSSProperties {
  return { "--reveal-delay": `${Math.min(index, 6) * 70}ms` } as CSSProperties;
}

export default function HomePage() {
  const formatCases: UseCase[] = ["annual-general-meetings", "conferences-events", "corporate-events", "fundraising-events"].map(
    (slug) => {
      const solution = getSolution(slug);
      const icon = solutionIcons[slug];
      const photo = photos[`format-${slug}`];
      if (!solution || !icon || !photo) throw new Error(`Missing solution or photo for ${slug}`);
      return {
        id: slug,
        title: solution.title,
        text: solution.card,
        points: solution.requirements.slice(0, 4),
        icon: icon.icon,
        tone: icon.tone,
        href: solutionPath(slug),
        linkLabel: `Explore ${solution.title.toLowerCase()}`,
        image: {
          src: photo.src,
          width: photo.width,
          height: photo.height,
          alt: photo.alt,
          caption: creditLine(photo)
        }
      };
    }
  );

  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", ...faqJsonLd(faqs) }} />

      {/* 1. Hero: a full-bleed photograph, a headline that rises into place, and the product chips */}
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero__media">
          <Image src={photos.hero.src} width={photos.hero.width} height={photos.hero.height} priority sizes="100vw" alt={photos.hero.alt} />
        </div>
        <div className="hero__overlay" aria-hidden="true" />
        <div className="container hero__content">
          <p className="chip chip--dark">
            <span className="chip__dot" aria-hidden="true" />
            Event technology for organisers
          </p>
          <h1 id="hero-title" className="display">
            <span className="line-mask">
              <span style={{ "--i": 0 } as CSSProperties}>Bring event operations</span>
            </span>
            <span className="line-mask">
              <span style={{ "--i": 1 } as CSSProperties}>
                and <span className="marker">engagement</span> together.
              </span>
            </span>
          </h1>
          <p className="lead">
            Raffora brings event management, ticketing and registration, fundraising, auctions, raffles and prize draws, and audience
            engagement into one platform. Use the parts your event needs.
          </p>
          <div className="hero__actions">
            <Link href="/contact/" className="button button--sun">
              Talk to our team <ArrowRight aria-hidden="true" className="icon-arrow" strokeWidth={1.75} />
            </Link>
            <Link href="/products/" className="button button--ghost-light">
              Explore the platform
            </Link>
          </div>
          <nav className="chip-rail" aria-label="Capabilities">
            {productMenu.map((item) => (
              <Link key={item.href} href={item.href} className="chip-rail__item">
                <IconTile name={item.icon} tone={item.tone} />
                {item.title}
              </Link>
            ))}
          </nav>
        </div>
      </section>

      {/* 2. Trusted by these organisers: a continuous logo carousel */}
      <TrustedLogos />

      <Marquee items={["Event management", "Ticketing & registration", "Fundraising", "Auctions", "Raffles & prize draws", "Audience engagement"]} />

      {/* 3. Insights: a snap rail of credited article images */}
      <section className="section" aria-labelledby="insights-title">
        <div className="container">
          <div className="section-head section-head--split" data-reveal style={reveal(0)}>
            <h2 id="insights-title" className="h2">
              Notes for event organisers
            </h2>
            <div>
              <p className="lead">Practical articles on registration, fundraising, auctions, AGMs and hybrid audiences. Each one ends with a checklist.</p>
              <Link href="/blog/" className="text-link">
                All insights <ArrowRight aria-hidden="true" className="icon-arrow" strokeWidth={1.75} />
              </Link>
            </div>
          </div>

          <div className="snap-rail" aria-label="Latest articles">
            {articles.map((article, index) => {
              const photo = photoForArticle(article.slug);
              const tone = articleTones[index % articleTones.length];
              return (
                <div key={article.slug} data-reveal style={reveal(index)}>
                  <article className="article-card">
                    <div className="article-card__media">
                      <Image src={photo.src} width={photo.width} height={photo.height} alt="" sizes="(max-width: 720px) 86vw, 400px" />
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
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Use-case tabs with a sticky photograph */}
      <section className="section section--ice" aria-labelledby="formats-title">
        <div className="container">
          <div className="section-head section-head--split" data-reveal>
            <h2 id="formats-title" className="h2">
              Built around the format of your event
            </h2>
            <p className="lead">Choose the format closest to yours. Each one lists the capabilities it uses and a checklist to start from.</p>
          </div>
          <UseCaseTabs cases={formatCases} />
        </div>
      </section>

      {/* 5. Six capabilities on the gradient band */}
      <section className="section capability-band" aria-labelledby="capabilities-title">
        <div className="container">
          <div className="section-head section-head--split" data-reveal>
            <h2 id="capabilities-title" className="h2">
              Six capabilities, one event record.
            </h2>
            <p className="lead">Use one capability on its own, or connect several to the same event. Each one has its own page.</p>
          </div>
          <div className="capability-grid">
            {productMenu.map((item, index) => (
              <div key={item.href} data-reveal style={reveal(index)}>
                <Link href={item.href} className="capability-tile">
                  <IconTile name={item.icon} tone={item.tone} />
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                  <span className="text-link">
                    Explore <ArrowRight aria-hidden="true" className="icon-arrow" strokeWidth={1.75} />
                  </span>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Workflow: five steps with icon badges */}
      <section className="section" aria-labelledby="workflow-title">
        <div className="container">
          <div className="section-head" data-reveal>
            <h2 id="workflow-title" className="h2">
              How an event runs on Raffora
            </h2>
            <p className="lead">One record, from the first draft of the event to the final report.</p>
          </div>
          <ol className="workflow">
            {workflow.map((step, index) => (
              <li key={step.title} className="workflow__step" data-reveal style={reveal(index)}>
                <span className="workflow__badge">
                  <IconTile name={step.icon} tone="ice" size="small" />
                </span>
                <p className="workflow__num">{String(index + 1).padStart(2, "0")}</p>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 7. Real event displays, in a snap rail */}
      <section className="section section--ice" aria-labelledby="evidence-title">
        <div className="container">
          <div className="section-head section-head--split" data-reveal>
            <h2 id="evidence-title" className="h2">
              Real raffle and event displays
            </h2>
            <p className="lead">
              Winner and closing screens from events where Raffora&apos;s display was used. They show what was on screen, not an endorsement
              by the organisations shown or a customer relationship.
            </p>
          </div>
          <div className="snap-rail" aria-label="Event display examples">
            {evidence.map((item, index) => (
              <figure key={item.src} className={`media-figure${index === 1 ? " media-figure--contain" : ""}`} data-reveal style={reveal(index)}>
                <div className="media-figure__frame">
                  <Image src={item.src} width={item.width} height={item.height} alt={item.alt} sizes="(max-width: 720px) 86vw, 400px" />
                </div>
                <figcaption>{item.caption}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Product walkthrough: a placeholder until the video exists */}
      <DemoPlaceholder id="demo-title" />

      {/* 9. Trust: a checklist whose ticks draw as they scroll into view */}
      <section className="section section--ice" aria-labelledby="trust-title">
        <div className="container split">
          <div data-reveal>
            <h2 id="trust-title" className="h2">
              Records you can check, and clear limits.
            </h2>
            <p className="lead" style={{ marginTop: "1rem" }}>
              We state what the platform does and where its limits are, so you can plan around them.
            </p>
            <div style={{ marginTop: "1.5rem" }}>
              <Link href="/security/" className="button button--outline">
                Read about trust and security <ArrowRight aria-hidden="true" className="icon-arrow" strokeWidth={1.75} />
              </Link>
            </div>
          </div>
          <ul className="checklist" data-reveal>
            {checks.map((item) => (
              <li key={item}>
                <CheckMark />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 10. Questions */}
      <FaqSection id="faq-title" items={faqs} lead="Short answers. For anything specific to your event, talk to our team." />

      {/* 11. Closing conversion */}
      <CtaBand
        id="cta-title"
        title="Discuss your event with our team."
        lead="Tell us what you are planning and which parts of the workflow matter most. We will talk the set-up through with you."
        primary={{ label: "Talk to our team", href: "/contact/" }}
        secondary={{ label: "Request pricing", href: "/pricing/" }}
      />

    </>
  );
}
