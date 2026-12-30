import type { Metadata } from "next";
import Link from "next/link";
import { ArrowIcon } from "@/components/icons";
import { Breadcrumbs, CtaBand, PageHero, SectionHead } from "@/components/primitives";
import { products } from "@/lib/products";
import { productPath } from "@/lib/routes";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "About",
  description:
    "Raffora is an event technology platform that brings people, events and opportunities together. Read about the problem it addresses and how we approach it.",
  path: "/about/"
});

const principles = [
  { title: "Clarity", body: "Event information, status and records should be easy to find, for organisers and for participants." },
  { title: "Participation", body: "People are not only attendees. They register, contribute, bid, respond and celebrate, and their part should be easy to join." },
  { title: "Trust", body: "We describe what the platform does, where its limits are and what needs confirming before an event." },
  { title: "Inclusion", body: "Events are used by people with different devices, connections, languages and access needs. Plan for them from the start." },
  { title: "Thoughtful technology", body: "Add a tool only where it removes real work. Simpler is usually better for the people using it on the day." }
];

export default function AboutPage() {
  return (
    <>
      <div className="container">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "About" }]} />
      </div>

      <PageHero
        tone="midnight"
        titleId="page-title"
        eyebrow="Who Raffora is"
        title="Event technology that helps people take part."
        lead={
          <>
            <span>People. Moments. Possibilities.</span>
          </>
        }
        actions={
          <Link href="/contact/" className="button button--sun">
            Talk to our team <ArrowIcon />
          </Link>
        }
      />

      <section className="section" aria-labelledby="what-title">
        <div className="container split">
          <div>
            <h2 id="what-title" className="h2">
              What Raffora is
            </h2>
            <p className="lead">
              Raffora is an all-in-one event technology platform that brings people, events and opportunities together through
              seamless ticketing, fundraising, auctions and audience engagement.
            </p>
          </div>
          <div className="prose">
            <p>
              Raffles and prize draws are one part of the platform. The wider product covers event management, ticketing and
              registration, fundraising, auctions and audience engagement, so one event can use the parts it needs.
            </p>
            <p>The aim is simple: fewer disconnected tools, clearer event operations and a better experience for the people taking part.</p>
          </div>
        </div>
      </section>

      <section className="section section--ice" aria-labelledby="problem-title">
        <div className="container split">
          <h2 id="problem-title" className="h2">
            The problem we are working on
          </h2>
          <div className="prose">
            <p>
              Events often run on disconnected tools. A registration list in one place, a prize list in another and a
              spreadsheet at the door. Coordination happens by message, and the people on the day have to find the information they
              need while the programme is already moving.
            </p>
            <p>
              When the event ends, the records are scattered. Organisers then rebuild the picture by hand, or cannot tell a pledge from
              a payment, or a winning bid from a settled sale.
            </p>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="approach-title">
        <div className="container">
          <SectionHead
            id="approach-title"
            title="The connected approach"
            lead="Event operations, participation, engagement and reporting run from one platform, so each step builds on the last."
          />
          <ol className="lifecycle lifecycle--four" aria-labelledby="approach-title">
            <li className="lifecycle__item">
              <span className="lifecycle__node" aria-hidden="true">1</span>
              <h3>Operations</h3>
              <p>Event details, people and access in one workspace.</p>
            </li>
            <li className="lifecycle__item">
              <span className="lifecycle__node" aria-hidden="true">2</span>
              <h3>Participation</h3>
              <p>Registration, tickets, check-in and the activities people join.</p>
            </li>
            <li className="lifecycle__item">
              <span className="lifecycle__node" aria-hidden="true">3</span>
              <h3>Engagement</h3>
              <p>Prompts, responses and results shown to the room.</p>
            </li>
            <li className="lifecycle__item">
              <span className="lifecycle__node" aria-hidden="true">4</span>
              <h3>Reporting</h3>
              <p>Records and exports, with each status kept distinct.</p>
            </li>
          </ol>
        </div>
      </section>

      <section className="section section--midnight" aria-labelledby="principles-title">
        <div className="container">
          <SectionHead id="principles-title" title="How we work" lead="Five principles guide what we build and how we describe it." />
          <ul className="principles">
            {principles.map((principle) => (
              <li key={principle.title}>
                <h3>{principle.title}</h3>
                <p>{principle.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section" aria-labelledby="where-title">
        <div className="container split">
          <div>
            <h2 id="where-title" className="h2">
              Where the examples come from
            </h2>
            <p className="lead">
              Several of the event displays on this site come from events in Kenya, where prizes are listed in Kenyan shillings. The
              same workflows apply to events elsewhere in Africa and beyond, but each event has its own rules, connectivity and
              audience.
            </p>
          </div>
          <div className="prose">
            <p>We do not claim any endorsement from the organisations shown in those displays. They show what was on screen at each event.</p>
          </div>
        </div>
      </section>

      <section className="section section--ice" aria-labelledby="ecosystem-title">
        <div className="container">
          <SectionHead id="ecosystem-title" title="Explore the six capabilities" />
          <ul className="product-links">
            {products.map((product) => (
              <li key={product.slug}>
                <Link href={productPath(product.slug)} className="product-link">
                  <span>{product.title}</span>
                  <ArrowIcon />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand
        id="about-cta"
        title="Let's build better event experiences."
        lead="Tell us about the event you are planning and how people will take part. We will start from there."
        primary={{ label: "Talk to our team", href: "/contact/" }}
        secondary={{ label: "Explore products", href: "/products/" }}
      />
    </>
  );
}
