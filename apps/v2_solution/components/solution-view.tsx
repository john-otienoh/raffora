import Link from "next/link";
import { ArrowIcon } from "@/components/icons";
import {
  Breadcrumbs,
  Callout,
  Checklist,
  CtaBand,
  FaqSection,
  FigureImage,
  PageHero,
  RelatedLinks,
  SectionHead
} from "@/components/primitives";
import { getProduct, type Product } from "@/lib/products";
import { productPath } from "@/lib/routes";
import type { Solution } from "@/lib/solutions";

// Each event format has its own composition, built around that event's real workflow.

const heroTone: Record<string, "light" | "ice" | "midnight" | "cobalt" | "sun"> = {
  "annual-general-meetings": "cobalt",
  "conferences-events": "ice",
  "corporate-events": "sun",
  "fundraising-events": "midnight"
};

const ctaTitle: Record<string, string> = {
  "annual-general-meetings": "Plan your next AGM with Raffora.",
  "conferences-events": "Create a connected conference experience.",
  "corporate-events": "Coordinate your next corporate event.",
  "fundraising-events": "Bring your fundraising event together with Raffora."
};

function productCards(solution: Solution) {
  return solution.products
    .map((slug) => getProduct(slug))
    .filter((item): item is Product => Boolean(item))
    .map((item) => ({ label: item.title, href: productPath(item.slug), text: item.card }));
}

function Shell({ solution, children }: { solution: Solution; children: React.ReactNode }) {
  return (
    <>
      <div className="container">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Solutions", href: "/solutions/" },
            { label: solution.title }
          ]}
        />
      </div>
      {children}
      <RelatedLinks id="related-products" title="Capabilities for this format" items={productCards(solution)} />
      <FaqSection id="solution-faq" items={solution.faq} lead="Short answers for this event format. Ask our team about the set-up for your event." />
      <CtaBand
        id="solution-cta"
        title={ctaTitle[solution.slug] ?? "Discuss your event with our team."}
        lead="Share the date, the format and the parts of the programme that matter most. We will talk the set-up through with you."
        primary={{ label: "Talk to our team", href: "/contact/" }}
        secondary={{ label: "View all solutions", href: "/solutions/" }}
      />
    </>
  );
}

function Hero({ solution, aside }: { solution: Solution; aside?: React.ReactNode }) {
  return (
    <PageHero
      tone={heroTone[solution.slug] ?? "light"}
      title={solution.h1}
      lead={solution.lead}
      eyebrow={solution.title}
      aside={aside}
      actions={
        <Link href="/contact/" className="button button--primary">
          Talk to our team <ArrowIcon />
        </Link>
      }
    />
  );
}

function Challenge({ solution }: { solution: Solution }) {
  return (
    <section className="section" aria-labelledby="challenge-title">
      <div className="container split">
        <div>
          <h2 id="challenge-title" className="h2">
            What this event usually involves
          </h2>
          <p className="lead">{solution.challenge}</p>
        </div>
        <div>
          <h3 className="h3-plain">Capabilities this format can use</h3>
          <div className="feature-list">
            <Checklist items={solution.requirements} />
          </div>
        </div>
      </div>
    </section>
  );
}

// AGM: three phases before, during and after the meeting, with the governance boundary stated plainly.
function AgmLayout({ solution }: { solution: Solution }) {
  const figure = solution.evidence;
  return (
    <Shell solution={solution}>
      <Hero
        solution={solution}
        aside={
          figure ? (
            <FigureImage
              src={figure.src}
              alt={figure.alt}
              caption={figure.caption}
              width={figure.width}
              height={figure.height}
              sizes="(max-width: 960px) 90vw, 520px"
              fit={figure.fit}
              priority
            />
          ) : null
        }
      />
      <section className="section" aria-labelledby="phases-title">
        <div className="container">
          <SectionHead id="phases-title" title="Before, during and after the meeting" lead="Each phase lists the activities Raffora supports. Formal procedure stays with your governing documents." />
          <div className="phases">
            {solution.phases.map((phase) => (
              <article className="phase" key={phase.title}>
                <h3>{phase.title}</h3>
                <ul>
                  {phase.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="section section--sun" aria-labelledby="governance-title">
        <div className="container split">
          <h2 id="governance-title" className="h2">
            The governance boundary
          </h2>
          {solution.callout ? <Callout title={solution.callout.title} body={solution.callout.body} tone="ice" /> : null}
        </div>
      </section>
      <Challenge solution={solution} />
    </Shell>
  );
}

// Conferences & Events: a four-stage journey across the programme.
function JourneyLayout({ solution }: { solution: Solution }) {
  return (
    <Shell solution={solution}>
      <Hero solution={solution} />
      <section className="section" aria-labelledby="journey-title">
        <div className="container">
          <SectionHead id="journey-title" title="From the first registration to the review" lead="Four stages, each with a clear owner on the day." />
          <ol className="stage-track" aria-labelledby="journey-title">
            {solution.steps.map((step, index) => (
              <li className="stage-track__item" key={step.title}>
                <span className="stage-track__num" aria-hidden="true">
                  {index + 1}
                </span>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <Challenge solution={solution} />
    </Shell>
  );
}

// Corporate Events: alternating narrative rows, with the room figure set beside the copy.
function NarrativeLayout({ solution }: { solution: Solution }) {
  const figure = solution.evidence;
  return (
    <Shell solution={solution}>
      <Hero solution={solution} />
      {figure ? (
        <section className="section section--ice" aria-label="Example from a real event">
          <div className="container">
            <FigureImage
              src={figure.src}
              alt={figure.alt}
              caption={figure.caption}
              width={figure.width}
              height={figure.height}
              sizes="(max-width: 960px) 100vw, 1100px"
              fit={figure.fit}
              className="media-figure--wide"
            />
          </div>
        </section>
      ) : null}
      <section className="section" aria-labelledby="narrative-title">
        <div className="container">
          <h2 id="narrative-title" className="sr-only">
            The corporate event, step by step
          </h2>
          <ol className="narrative">
            {solution.steps.map((step, index) => (
              <li className="narrative__row" key={step.title}>
                <p className="narrative__index" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <Challenge solution={solution} />
    </Shell>
  );
}

// Fundraising Events: two tracks, activities and records, kept distinct.
function TracksLayout({ solution }: { solution: Solution }) {
  const figure = solution.evidence;
  const [activities, records] = solution.phases;
  return (
    <Shell solution={solution}>
      <Hero
        solution={solution}
        aside={
          figure ? (
            <FigureImage
              src={figure.src}
              alt={figure.alt}
              caption={figure.caption}
              width={figure.width}
              height={figure.height}
              sizes="(max-width: 960px) 90vw, 440px"
              fit={figure.fit}
            />
          ) : null
        }
      />
      <section className="section" aria-labelledby="tracks-title">
        <div className="container">
          <SectionHead id="tracks-title" title="Activities on one side, records on the other" lead="Keeping them apart is what lets the report say what was promised, what was received and what was won." />
          <div className="tracks">
            {[activities, records].filter(Boolean).map((track) => (
              <article className="track" key={track.title}>
                <h3>{track.title}</h3>
                <ul>
                  {track.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="section section--midnight" aria-labelledby="payments-note-title">
        <div className="container split">
          <h2 id="payments-note-title" className="h2">
            Payments are stated as they are
          </h2>
          {solution.callout ? <Callout title={solution.callout.title} body={solution.callout.body} tone="sun" /> : null}
        </div>
      </section>
      <Challenge solution={solution} />
    </Shell>
  );
}

const views: Record<string, (props: { solution: Solution }) => React.ReactNode> = {
  phases: AgmLayout,
  journey: JourneyLayout,
  narrative: NarrativeLayout,
  tracks: TracksLayout
};

export function SolutionView({ solution }: { solution: Solution }) {
  const View = views[solution.layout];
  return <>{View({ solution })}</>;
}
