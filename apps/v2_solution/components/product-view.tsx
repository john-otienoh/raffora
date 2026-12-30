import Link from "next/link";
import { ArrowIcon } from "@/components/icons";
import {
  Breadcrumbs,
  Callout,
  Checklist,
  CtaBand,
  DemoPlaceholder,
  FaqSection,
  FigureImage,
  PageHero,
  RelatedLinks,
  SectionHead,
  StepList
} from "@/components/primitives";
import type { Product } from "@/lib/products";
import { productPath, solutionPath } from "@/lib/routes";
import { getSolution } from "@/lib/solutions";
import { getProduct } from "@/lib/products";

// Each product has its own composition. The content comes from lib/products.ts; the arrangement lives here.

const heroTone: Record<string, "light" | "ice" | "midnight" | "cobalt" | "sun"> = {
  "event-management": "ice",
  "ticketing-registration": "light",
  fundraising: "sun",
  auctions: "midnight",
  "raffles-prize-draws": "cobalt",
  "audience-engagement": "ice"
};

const ctaTitle: Record<string, string> = {
  "event-management": "Plan your next event with Raffora.",
  "ticketing-registration": "Create a smoother registration experience.",
  fundraising: "Plan your fundraising experience with clear records.",
  auctions: "Bring your auction into the event experience.",
  "raffles-prize-draws": "Run a better-organised prize draw.",
  "audience-engagement": "Make participation part of your event."
};

const ledgerRows = [
  { status: "Pledged", meaning: "A commitment to give that has not been received yet." },
  { status: "Recorded offline", meaning: "A gift your team has logged, such as one received in person at the event." },
  { status: "Received", meaning: "A contribution that has been received and recorded as settled." },
  { status: "Refunded", meaning: "An amount returned to a supporter after a contribution was recorded." }
];

const lotFields = [
  "Title and description",
  "Images, where you have them",
  "Donor or sponsor attribution",
  "Opening bid and minimum increment",
  "Closing time",
  "Lot status and winner record"
];

function relatedSolutionCards(slugs: string[]) {
  return slugs
    .map((slug) => getSolution(slug))
    .filter((solution): solution is NonNullable<ReturnType<typeof getSolution>> => Boolean(solution))
    .map((solution) => ({ label: solution.title, href: solutionPath(solution.slug), text: solution.card }));
}

function relatedProductCards(slugs: string[]) {
  return slugs
    .map((slug) => getProduct(slug))
    .filter((item): item is NonNullable<ReturnType<typeof getProduct>> => Boolean(item))
    .map((item) => ({ label: item.title, href: productPath(item.slug), text: item.card }));
}

function Shell({ product, children }: { product: Product; children: React.ReactNode }) {
  return (
    <>
      <div className="container">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Products", href: "/products/" },
            { label: product.title }
          ]}
        />
      </div>
      {children}
      <RelatedLinks
        id="related-solutions"
        title="Event formats that use this capability"
        items={relatedSolutionCards(product.solutions)}
      />
      <RelatedLinks id="related-products" title="Related capabilities" items={relatedProductCards(product.products)} />
      <FaqSection id="product-faq" items={product.faq} lead="Answers for this capability. For anything specific to your event, ask our team." />
      <CtaBand
        id="product-cta"
        title={ctaTitle[product.slug] ?? "Talk to our team."}
        lead={`Tell us how you would use ${product.title} and we will talk through the set-up with you.`}
        primary={{ label: `Discuss ${product.title}`, href: "/contact/" }}
        secondary={{ label: "Explore all products", href: "/products/" }}
      />
    </>
  );
}

function HeroFor({ product, aside }: { product: Product; aside?: React.ReactNode }) {
  return (
    <PageHero
      titleId="page-title"
      tone={heroTone[product.slug] ?? "light"}
      title={product.h1}
      lead={product.lead}
      eyebrow={product.title}
      aside={aside}
      actions={
        <>
          <Link href="/contact/" className="button button--primary">
            Discuss {product.title} <ArrowIcon />
          </Link>
          <Link href="/products/" className="button button--outline">
            Explore all products
          </Link>
        </>
      }
    />
  );
}

function ChallengeBlock({ product }: { product: Product }) {
  return (
    <section className="section" aria-labelledby="challenge-title">
      <div className="container split">
        <div>
          <h2 id="challenge-title" className="h2">
            The organiser&apos;s challenge
          </h2>
          <p className="lead">{product.challenge}</p>
        </div>
        <Callout title={product.callout.title} body={product.callout.body} tone="ice" />
      </div>
    </section>
  );
}

function CapabilitiesBlock({ product, id = "capabilities-title" }: { product: Product; id?: string }) {
  return (
    <section className="section section--ice" aria-labelledby={id}>
      <div className="container">
        <SectionHead id={id} title={`What ${product.title} covers`} />
        <div className="feature-list">
          <Checklist items={product.capabilities} />
        </div>
      </div>
    </section>
  );
}

// 1. Event Management: a lifecycle track from setup to records.
function LifecycleLayout({ product }: { product: Product }) {
  return (
    <Shell product={product}>
      <HeroFor product={product} />
      <ChallengeBlock product={product} />
      <section className="section" aria-labelledby="lifecycle-title">
        <div className="container">
          <SectionHead id="lifecycle-title" title="One event, from setup to records" lead="Each stage uses the same event record, so nothing has to be copied between tools." />
          <ol className="lifecycle" aria-labelledby="lifecycle-title">
            {product.steps.map((step, index) => (
              <li className="lifecycle__item" key={step.title}>
                <span className="lifecycle__node" aria-hidden="true">
                  {index + 1}
                </span>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <CapabilitiesBlock product={product} />
      <DemoPlaceholder id="demo-title" />
    </Shell>
  );
}

// 2. Ticketing & Registration: a vertical timeline from publishing to review.
function JourneyLayout({ product }: { product: Product }) {
  return (
    <Shell product={product}>
      <HeroFor product={product} />
      <section className="section" aria-labelledby="journey-title">
        <div className="container split">
          <div>
            <h2 id="journey-title" className="h2">
              From registration to entry
            </h2>
            <p className="lead">{product.challenge}</p>
          </div>
          <ol className="timeline" aria-labelledby="journey-title">
            {product.steps.map((step, index) => (
              <li className="timeline__item" key={step.title}>
                <span className="timeline__marker" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <CapabilitiesBlock product={product} />
      <section className="section" aria-labelledby="payments-title">
        <div className="container split">
          <h2 id="payments-title" className="h2">
            Before you publish a paid ticket
          </h2>
          <Callout title={product.callout.title} body={product.callout.body} tone="sky" />
        </div>
      </section>
    </Shell>
  );
}

// 3. Fundraising: a ledger that keeps each contribution status apart.
function LedgerLayout({ product }: { product: Product }) {
  return (
    <Shell product={product}>
      <HeroFor product={product} />
      <ChallengeBlock product={product} />
      <section className="section section--ice" aria-labelledby="ledger-title">
        <div className="container">
          <SectionHead id="ledger-title" title="Each contribution has one status" lead="A report built from these statuses says what was promised, what was logged and what was received." />
          <table className="ledger">
            <caption className="sr-only">Contribution statuses used in Raffora fundraising records</caption>
            <thead>
              <tr>
                <th scope="col">Status</th>
                <th scope="col">What it means</th>
              </tr>
            </thead>
            <tbody>
              {ledgerRows.map((row) => (
                <tr key={row.status}>
                  <th scope="row">{row.status}</th>
                  <td>{row.meaning}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
      <section className="section" aria-labelledby="fund-steps-title">
        <div className="container split">
          <div>
            <h2 id="fund-steps-title" className="h2">
              From campaign set-up to follow-up
            </h2>
          </div>
          <StepList steps={product.steps} id="fund-steps-title" />
        </div>
      </section>
      <CapabilitiesBlock product={product} />
    </Shell>
  );
}

// 4. Auctions: a lot flow, with the catalogue fields shown alongside.
function CatalogueLayout({ product }: { product: Product }) {
  return (
    <Shell product={product}>
      <HeroFor
        product={product}
        aside={
          <div className="fields-card">
            <h2 className="fields-card__title">What each lot holds</h2>
            <ul className="fields-card__list">
              {lotFields.map((field) => (
                <li key={field}>{field}</li>
              ))}
            </ul>
          </div>
        }
      />
      <section className="section" aria-labelledby="lot-flow-title">
        <div className="container">
          <SectionHead id="lot-flow-title" title="From catalogue to handover" lead={product.challenge} />
          <ol className="lot-flow" aria-labelledby="lot-flow-title">
            {product.steps.map((step, index) => (
              <li className="lot-flow__item" key={step.title}>
                <span className="lot-flow__num" aria-hidden="true">
                  {index + 1}
                </span>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section className="section section--midnight" aria-labelledby="settlement-title">
        <div className="container split">
          <h2 id="settlement-title" className="h2">
            Winning a lot and paying for it are separate records
          </h2>
          <Callout title={product.callout.title} body={product.callout.body} tone="sun" />
        </div>
      </section>
      <CapabilitiesBlock product={product} />
    </Shell>
  );
}

// 5. Raffles & Prize Draws: numbered rounds, a figure from a real winner display, and the records section.
function RoundsLayout({ product }: { product: Product }) {
  return (
    <Shell product={product}>
      <HeroFor
        product={product}
        aside={
          <FigureImage
            src="/images/evidence/acea-christmas-raffle.webp"
            alt="Raffle winner display from the ACEA Christmas raffle, showing ticket 290"
            caption="Raffle winner display at the ACEA Christmas raffle: ticket 290 and a Safaricom airtime prize worth KES 10,000."
            width={720}
            height={497}
            sizes="(max-width: 960px) 90vw, 520px"
            priority
          />
        }
      />
      <ChallengeBlock product={product} />
      <section className="section" aria-labelledby="rounds-title">
        <div className="container">
          <SectionHead id="rounds-title" title="Run a draw in clear steps" lead="Each step leaves a record, so the operator and the organiser can explain every result afterwards." />
          <ol className="rounds" aria-labelledby="rounds-title">
            {product.steps.map((step, index) => (
              <li className="rounds__item" key={step.title}>
                <span className="rounds__num" aria-hidden="true">
                  {index + 1}
                </span>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section className="section section--cobalt" aria-labelledby="records-title">
        <div className="container split">
          <div>
            <h2 id="records-title" className="h2">
              What the draw record does, and does not, claim
            </h2>
            <p className="lead">
              Draw records use a SHA-256 record chain. That makes edits to stored records detectable when the chain is checked. It is not
              independent auditing, certification or an immutable server-side audit log.
            </p>
          </div>
          <Callout title={product.callout.title} body={product.callout.body} tone="sun" />
        </div>
      </section>
      <CapabilitiesBlock product={product} />
    </Shell>
  );
}

// 6. Audience Engagement: a prompt-to-review loop, with the in-person and remote note.
function LoopLayout({ product }: { product: Product }) {
  return (
    <Shell product={product}>
      <HeroFor
        product={product}
        aside={
          <ol className="loop" aria-label="Engagement loop">
            {product.steps.map((step, index) => (
              <li key={step.title} className="loop__item">
                <span className="loop__label">{step.title}</span>
                {index < product.steps.length - 1 ? (
                  <span className="loop__arrow" aria-hidden="true">
                    →
                  </span>
                ) : (
                  <span className="loop__return">Then back to the next prompt</span>
                )}
              </li>
            ))}
          </ol>
        }
      />
      <ChallengeBlock product={product} />
      <section className="section" aria-labelledby="loop-steps-title">
        <div className="container split">
          <div>
            <h2 id="loop-steps-title" className="h2">
              Each step has an owner
            </h2>
            <p className="lead">Decide who writes the prompt, who moderates it and who shares the result before the session starts.</p>
          </div>
          <StepList steps={product.steps} id="loop-steps-title" />
        </div>
      </section>
      <CapabilitiesBlock product={product} />
      <section className="section section--ice" aria-labelledby="hybrid-title">
        <div className="container split">
          <h2 id="hybrid-title" className="h2">
            In the room and on screens elsewhere
          </h2>
          <Callout title={product.callout.title} body={product.callout.body} tone="mint" />
        </div>
      </section>
    </Shell>
  );
}

const views: Record<string, (props: { product: Product }) => React.ReactNode> = {
  lifecycle: LifecycleLayout,
  journey: JourneyLayout,
  ledger: LedgerLayout,
  catalogue: CatalogueLayout,
  rounds: RoundsLayout,
  loop: LoopLayout
};

export function ProductView({ product }: { product: Product }) {
  const View = views[product.layout];
  return <>{View({ product })}</>;
}
