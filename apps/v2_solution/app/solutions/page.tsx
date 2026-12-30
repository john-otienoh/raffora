import type { Metadata } from "next";
import Link from "next/link";
import { ArrowIcon } from "@/components/icons";
import { Breadcrumbs, CtaBand, FaqSection, PageHero, SectionHead, StepList } from "@/components/primitives";
import { getProduct } from "@/lib/products";
import { solutionPath } from "@/lib/routes";
import { pageMetadata } from "@/lib/seo";
import { solutions } from "@/lib/solutions";

export const metadata: Metadata = pageMetadata({
  title: "Solutions",
  description:
    "Raffora supports annual general meetings, conferences, corporate events and fundraising events. Find the format closest to your event.",
  path: "/solutions/"
});

const commonWorkflow = [
  { title: "Planning and event set-up", body: "Create the event, its details and branding, and assign the people who run it." },
  { title: "Registration and participants", body: "Publish registration or import the people list, and keep it current." },
  { title: "Event-day coordination", body: "Check people in, run the programme and invite audience participation." },
  { title: "Fundraising, auction or prize activities", body: "Add them where they suit the event, with their own records." },
  { title: "Reporting and records", body: "Review attendance and activity, and export the records for follow-up." }
];

const faqs = [
  {
    question: "Can Raffora support different event formats?",
    answer: "Yes. The four formats on this page use different combinations of the six capabilities, and each has its own page."
  },
  {
    question: "Can we select only the capabilities we need?",
    answer: "Yes. Start with the capabilities your event uses. Add others later if the event changes."
  },
  {
    question: "Can our team manage more than one event?",
    answer: "Yes. Each event keeps its own details, participants and records."
  },
  {
    question: "How can we discuss a specific event workflow?",
    answer: "Send an enquiry from the contact page and describe the event. Our team will talk through the workflow with you."
  }
];

const benefits = [
  { title: "Fewer tools to reconcile", body: "Event details, participants and activity records sit in one place instead of several.", tone: "cobalt" },
  { title: "Clearer event operations", body: "Staff work from the same list and see the same status for each event.", tone: "mint" },
  { title: "A consistent participant experience", body: "Participants meet the same event information, whichever activity they take part in.", tone: "sun" }
];

export default function SolutionsPage() {
  return (
    <>
      <div className="container">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Solutions" }]} />
      </div>

      <PageHero
        tone="light"
        titleId="page-title"
        eyebrow="Event formats"
        title="One platform, different event needs."
        lead="Simplify event planning, participation and engagement with the capabilities each format needs. Not every event needs every product."
        actions={
          <>
            <a href="#formats" className="button button--primary">
              Explore solutions <ArrowIcon />
            </a>
            <Link href="/contact/" className="button button--outline">
              Talk to our team
            </Link>
          </>
        }
      />

      <section className="section" id="formats" aria-labelledby="formats-title">
        <div className="container">
          <SectionHead id="formats-title" title="Choose the format closest to your event" lead="Each format names its main operational challenge and links to the steps it involves." />
          <div className="solution-grid">
            {solutions.map((solution, index) => {
              const tone = ["cobalt", "mint", "sun", "tangerine"][index] ?? "cobalt";
              return (
                <article key={solution.slug} className={`solution-card solution-card--${tone}`}>
                  <h3>{solution.title}</h3>
                  <p>{solution.card}</p>
                  <Link href={solutionPath(solution.slug)} className="text-link">
                    Explore {solution.title.toLowerCase()} <ArrowIcon />
                  </Link>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section section--ice" aria-labelledby="workflow-title">
        <div className="container split">
          <div>
            <h2 id="workflow-title" className="h2">
              The steps most events share
            </h2>
            <p className="lead">Each format uses some or all of these steps. The solution pages show the detail for each one.</p>
          </div>
          <StepList steps={commonWorkflow} id="workflow-title" />
        </div>
      </section>

      <section className="section" aria-labelledby="map-title">
        <div className="container">
          <SectionHead id="map-title" title="Which capabilities each format uses" lead="These are the capabilities each format draws on most often." />
          <ul className="map-list">
            {solutions.map((solution) => (
              <li key={solution.slug} className="map-list__row">
                <Link href={solutionPath(solution.slug)} className="map-list__name">
                  {solution.title}
                </Link>
                <ul className="map-list__chips">
                  {solution.products.slice(0, 4).map((slug) => {
                    const product = getProduct(slug);
                    return product ? (
                      <li key={slug}>
                        <Link href={`/products/${slug}/`}>{product.title}</Link>
                      </li>
                    ) : null;
                  })}
                </ul>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section--midnight" aria-labelledby="benefits-title">
        <div className="container split">
          <div>
            <h2 id="benefits-title" className="h2">
              Why use one connected platform
            </h2>
            <p className="lead">The intended benefits are clearer operations and fewer tools to reconcile. They depend on how your event is set up.</p>
          </div>
          <ul className="point-list">
            {benefits.map((benefit) => (
              <li key={benefit.title} className={`point point--${benefit.tone}`}>
                <h3>{benefit.title}</h3>
                <p>{benefit.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <FaqSection id="solutions-faq" items={faqs} />

      <CtaBand
        id="solutions-cta"
        title="Discuss your event requirements."
        lead="Tell us about the format, the date and the activities you have planned. We will talk through the set-up with you."
        primary={{ label: "Discuss your event", href: "/contact/" }}
        secondary={{ label: "Explore products", href: "/products/" }}
      />
    </>
  );
}
