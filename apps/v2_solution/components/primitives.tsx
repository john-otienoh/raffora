import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowIcon, PlayGlyph } from "@/components/icons";
import type { Faq, Step } from "@/lib/products";

// Shared building blocks. Every page composes these; none of them hold page-specific copy.

export function Breadcrumbs({ items }: { items: { label: string; href?: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="breadcrumbs">
      <ol>
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <li key={`${item.label}-${index}`}>
              {item.href && !isLast ? <Link href={item.href}>{item.label}</Link> : <span aria-current="page">{item.label}</span>}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

export function PageHero({
  title,
  lead,
  actions,
  aside,
  tone = "light",
  eyebrow,
  titleId = "page-title",
  className = ""
}: {
  title: string;
  lead: ReactNode;
  actions?: ReactNode;
  aside?: ReactNode;
  tone?: "light" | "ice" | "midnight" | "cobalt" | "sun";
  eyebrow?: string;
  titleId?: string;
  className?: string;
}) {
  return (
    <section className={`page-hero page-hero--${tone} ${className}`.trim()} aria-labelledby={titleId}>
      <div className="container page-hero__grid">
        <div className="page-hero__copy rise">
          {eyebrow ? (
            <p className="chip">
              <span className="chip__dot" aria-hidden="true" />
              {eyebrow}
            </p>
          ) : null}
          <h1 id={titleId} className="display">
            {title}
          </h1>
          <div className="lead">{lead}</div>
          {actions ? <div className="hero__actions">{actions}</div> : null}
        </div>
        {aside ? <div className="page-hero__aside rise rise--late">{aside}</div> : null}
      </div>
    </section>
  );
}

export function SectionHead({
  id,
  title,
  lead,
  action,
  split = false
}: {
  id: string;
  title: string;
  lead?: ReactNode;
  action?: ReactNode;
  split?: boolean;
}) {
  return (
    <div className={`section-head${split ? " section-head--split" : ""}`}>
      <h2 id={id} className="h2">
        {title}
      </h2>
      {lead ? <div className="lead">{lead}</div> : null}
      {action ? <div>{action}</div> : null}
    </div>
  );
}

export function CheckMark({ className = "check-mark" }: { className?: string }) {
  // pathLength="1" lets the stroke be drawn with a 0 to 1 dash offset.
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className={className} focusable="false">
      <path pathLength={1} d="M4.5 12.5 9.5 17.5 19.5 6.5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Checklist({ items, label }: { items: string[]; label?: string }) {
  return (
    <ul className="checklist" aria-label={label}>
      {items.map((item) => (
        <li key={item}>
          <CheckMark />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export function StepList({ steps, id }: { steps: Step[]; id?: string }) {
  return (
    <ol className="steps" aria-labelledby={id}>
      {steps.map((step, index) => (
        <li className="steps__item" key={step.title}>
          <span className="steps__num" aria-hidden="true">
            {String(index + 1).padStart(2, "0")}
          </span>
          <h3>{step.title}</h3>
          <p>{step.body}</p>
        </li>
      ))}
    </ol>
  );
}

export function Callout({ title, body, tone = "sun" }: { title: string; body: string; tone?: "sun" | "mint" | "sky" | "ice" }) {
  return (
    <aside className={`callout callout--${tone}`}>
      <h3>{title}</h3>
      <p>{body}</p>
    </aside>
  );
}

export function FigureImage({
  src,
  alt,
  caption,
  width,
  height,
  sizes,
  fit = "cover",
  priority = false,
  className = ""
}: {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
  sizes: string;
  fit?: "cover" | "contain";
  priority?: boolean;
  className?: string;
}) {
  return (
    <figure className={`media-figure media-figure--${fit} ${className}`.trim()}>
      <div className="media-figure__frame">
        <Image src={src} alt={alt} width={width} height={height} sizes={sizes} priority={priority} />
      </div>
      <figcaption>{caption}</figcaption>
    </figure>
  );
}

export function FaqSection({ id, items, lead }: { id: string; items: Faq[]; lead?: string }) {
  return (
    <section className="section section--ice" aria-labelledby={id}>
      <div className="container split">
        <div>
          <h2 id={id} className="h2">
            Questions and answers
          </h2>
          {lead ? <p className="lead">{lead}</p> : null}
        </div>
        <div className="faq">
          {items.map((item) => (
            <details key={item.question}>
              <summary>{item.question}</summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function CtaBand({
  id,
  title,
  lead,
  primary,
  secondary,
  tone = "cobalt"
}: {
  id: string;
  title: string;
  lead: string;
  primary: { label: string; href: string };
  secondary?: { label: string; href: string };
  tone?: "cobalt" | "midnight";
}) {
  return (
    <section className={`section section--${tone}`} aria-labelledby={id}>
      <div className="container cta-band">
        <div>
          <h2 id={id} className="h2 h2--large">
            {title}
          </h2>
          <p className="lead">{lead}</p>
        </div>
        <div className="cta-band__actions">
          <Link href={primary.href} className="button button--light">
            {primary.label} <ArrowIcon />
          </Link>
          {secondary ? (
            <Link href={secondary.href} className="button button--ghost-light">
              {secondary.label}
            </Link>
          ) : null}
        </div>
      </div>
    </section>
  );
}

// A designed placeholder. It has no play control and no video source; replace the frame with a real <video> or
// approved embed when the walkthrough exists.
export function DemoPlaceholder({ id }: { id: string }) {
  return (
    <section className="section section--midnight" aria-labelledby={id}>
      <div className="container demo">
        <div className="demo__copy">
          <p className="chip chip--dark">
            <span className="chip__dot" aria-hidden="true" />
            Product walkthrough
          </p>
          <h2 id={id} className="h2">
            A closer look at Raffora is coming soon.
          </h2>
          <p className="lead">We&apos;re preparing a short walkthrough of the platform.</p>
          <p className="demo__status">Product demo coming soon</p>
        </div>
        <div className="demo__frame">
          <PlayGlyph className="demo__glyph" />
          <p>Walkthrough video will appear here</p>
        </div>
      </div>
    </section>
  );
}

export function RelatedLinks({
  id,
  title,
  items
}: {
  id: string;
  title: string;
  items: { label: string; href: string; text: string }[];
}) {
  return (
    <section className="section" aria-labelledby={id}>
      <div className="container">
        <h2 id={id} className="h2">
          {title}
        </h2>
        <ul className="related-grid">
          {items.map((item) => (
            <li key={item.href}>
              <Link href={item.href} className="related-card">
                <span className="related-card__title">{item.label}</span>
                <span className="related-card__text">{item.text}</span>
                <span className="text-link">
                  Read more <ArrowIcon />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
