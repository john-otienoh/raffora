import type { Metadata } from "next";
import Link from "next/link";
import { ArrowIcon } from "@/components/icons";
import { Breadcrumbs, CtaBand, DemoPlaceholder, FaqSection, PageHero, SectionHead, StepList } from "@/components/primitives";
import { getSolution } from "@/lib/solutions";
import { products } from "@/lib/products";
import { productPath, solutionPath } from "@/lib/routes";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Products",
  description:
    "Six connected event capabilities: event management, ticketing and registration, fundraising, auctions, raffles and prize draws, and audience engagement.",
  path: "/products/"
});

const workflow = [
  { title: "Set up the event", body: "An AGM is created in Event Management with its date, venue, branding and status." },
  { title: "Load the attendee list", body: "Members and guests are imported or registered through Ticketing & Registration." },
  { title: "Check people in", body: "Staff look up each attendee and record attendance on the day." },
  { title: "Run a prize draw", body: "Raffles & Prize Draws runs the draw on a separate screen, round by round." },
  { title: "Export the records", body: "Attendance, draw and activity records are exported as CSV or Excel for the report." }
];

const faqs = [
  {
    question: "Are the products used separately or together?",
    answer: "Either. Each product works on its own, and they can share one event record when an event uses more than one."
  },
  {
    question: "Can an organisation run multiple events?",
    answer: "Yes. Each event keeps its own details, participants, activities and records."
  },
  {
    question: "Can different team members have different permissions?",
    answer: "Yes. Access is set by role for each team member, so people see what their role needs."
  },
  {
    question: "Which capabilities are available today?",
    answer: "All six capabilities are part of the Raffora platform. Talk to our team about which ones your event needs and how they are set up."
  },
  {
    question: "How do we request a demonstration?",
    answer: "Send an enquiry from the contact page and choose Product demonstration, or email hello@raffora.co.ke."
  }
];

const toneFor: Record<string, string> = {
  "event-management": "sun",
  "ticketing-registration": "sky",
  fundraising: "tangerine",
  auctions: "mint",
  "raffles-prize-draws": "cobalt",
  "audience-engagement": "ice"
};

export default function ProductsPage() {
  return (
    <>
      <div className="container">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Products" }]} />
      </div>

      <PageHero
        tone="ice"
        titleId="page-title"
        eyebrow="The Raffora platform"
        title="Event technology that connects the whole event."
        lead="Choose the capabilities your event needs. They share one event record, so set-up, participants, activities, audience participation and reports stay connected."
        actions={
          <>
            <Link href="/contact/" className="button button--primary">
              Talk to our team <ArrowIcon />
            </Link>
            <Link href="/solutions/" className="button button--outline">
              View solutions
            </Link>
          </>
        }
      />

      {/* Ecosystem map */}
      <section className="section" aria-labelledby="ecosystem-title">
        <div className="container">
          <SectionHead
            id="ecosystem-title"
            title="How the capabilities fit together"
            lead="Event set-up comes first. Participants, event activities, audience participation and reporting then build on the same record."
          />
          <div className="ecosystem">
            <ul className="ecosystem__nodes" aria-label="Capabilities">
              {products.map((product) => (
                <li key={product.slug} className={`ecosystem__node ecosystem__node--${toneFor[product.slug]}`}>
                  <Link href={productPath(product.slug)}>{product.title}</Link>
                </li>
              ))}
            </ul>
            <p className="ecosystem__base">One shared event record: details, people, activities and results</p>
          </div>
        </div>
      </section>

      {/* Six capability entries */}
      <section className="section section--ice" aria-labelledby="entries-title">
        <div className="container">
          <SectionHead id="entries-title" title="Six capabilities" lead="Each one has its own page, with the workflow, the capabilities and the questions it answers." />
          <div className="entry-grid">
            {products.map((product) => (
              <article key={product.slug} className={`entry entry--${toneFor[product.slug]}`}>
                <h3>{product.title}</h3>
                <p>{product.card}</p>
                <ul>
                  {product.capabilities.slice(0, 3).map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <Link href={productPath(product.slug)} className="text-link">
                  Explore {product.title.toLowerCase()} <ArrowIcon />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Worked example */}
      <section className="section" aria-labelledby="example-title">
        <div className="container split">
          <div>
            <h2 id="example-title" className="h2">
              One event, several capabilities
            </h2>
            <p className="lead">
              An AGM with a prize draw uses four capabilities, with one event record connecting them. The steps below show how it runs.
            </p>
          </div>
          <StepList steps={workflow} id="example-title" />
        </div>
      </section>

      {/* Capability to event mapping */}
      <section className="section section--midnight" aria-labelledby="mapping-title">
        <div className="container">
          <SectionHead id="mapping-title" title="Which capabilities suit which events" lead="Not every event needs every capability. These are the formats each one is commonly used for." />
          <ul className="map-list">
            {products.map((product) => (
              <li key={product.slug} className="map-list__row">
                <Link href={productPath(product.slug)} className="map-list__name">
                  {product.title}
                </Link>
                <ul className="map-list__chips">
                  {product.solutions.map((slug) => {
                    const solution = getSolution(slug);
                    return solution ? (
                      <li key={slug}>
                        <Link href={solutionPath(slug)}>{solution.title}</Link>
                      </li>
                    ) : null;
                  })}
                </ul>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Platform administration */}
      <section className="section" aria-labelledby="admin-title">
        <div className="container split">
          <div>
            <h2 id="admin-title" className="h2">
              Organisation and event oversight
            </h2>
            <p className="lead">
              Workspaces keep each organisation&apos;s events separate. Team permissions control who can change what, and reports show the
              activity behind each event.
            </p>
            <Link href="/security/" className="button button--outline">
              How access and records work <ArrowIcon />
            </Link>
          </div>
          <ul className="check-list">
            <li>Organisation workspaces with separate events</li>
            <li>Team permissions set by role for each event</li>
            <li>Event-level controls for activities, displays and status</li>
            <li>Reporting and exports for event records</li>
          </ul>
        </div>
      </section>

      <DemoPlaceholder id="demo-title" />

      <FaqSection id="products-faq" items={faqs} lead="Questions about how the capabilities work together." />

      <CtaBand
        id="products-cta"
        title="Find the right set-up for your events."
        lead="Tell us about your event and the parts of the workflow that matter most. We will talk through what fits."
        primary={{ label: "Talk to our team", href: "/contact/" }}
        secondary={{ label: "View solutions", href: "/solutions/" }}
      />
    </>
  );
}
