import type { Metadata } from "next";
import Link from "next/link";
import { ArrowIcon } from "@/components/icons";
import { Breadcrumbs, CtaBand, FaqSection, PageHero, SectionHead } from "@/components/primitives";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Pricing",
  description:
    "How pricing is discussed for Raffora. We agree the set-up for your event first, so this page lists no prices.",
  path: "/pricing/"
});

const factors = [
  { title: "The capabilities you need", body: "Which of the six capabilities the event uses, and the workflow around them." },
  { title: "The shape of the event", body: "Its format, timing, the number of people involved and the number of activities." },
  { title: "Support you want", body: "How much help you want with set-up, training and the event itself." },
  { title: "Any custom requirements", body: "Integrations, branding or workflows that need a separate conversation." }
];

const confirmed = [
  "The capabilities in scope for your event",
  "Event dates, format and expected scale",
  "Onboarding, training and support arrangements",
  "Any payment integrations you intend to enable, and their costs",
  "Anything that needs a written agreement before you commit"
];

const faqs = [
  {
    question: "Is pricing per event or per organisation?",
    answer: "We confirm the pricing basis when we talk, using your event or organisation's needs. No price is published on this page."
  },
  {
    question: "Which products are included?",
    answer: "The products in scope are agreed with you. Each product page describes what that capability does."
  },
  {
    question: "Are there setup or onboarding fees?",
    answer: "Any set-up or onboarding cost is confirmed with you in writing before you commit."
  },
  {
    question: "Can we request a custom configuration?",
    answer: "Yes. Tell us the capabilities and event formats you need, and we will talk through a configuration that fits."
  },
  {
    question: "How are payment processing costs handled?",
    answer: "Payment processing depends on the payment integrations enabled for your event. We explain those costs before you use them."
  }
];

export default function PricingPage() {
  return (
    <>
      <div className="container">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Pricing" }]} />
      </div>

      <PageHero
        tone="light"
        titleId="page-title"
        eyebrow="Pricing"
        title="Pricing that fits the event you are planning."
        lead="We agree pricing in a conversation about your event. We start with the capabilities you need, the scale of the event and the support you want, then confirm the figures with you."
        actions={
          <>
            <Link href="/contact/" className="button button--primary">
              Request pricing <ArrowIcon />
            </Link>
            <Link href="/products/" className="button button--outline">
              Explore products
            </Link>
          </>
        }
      />

      <section className="section" aria-labelledby="enquiry-model-title">
        <div className="container">
          <SectionHead
            id="enquiry-model-title"
            title="An enquiry-led model"
            lead="This page does not publish plan prices, limits or transaction fees. We do not want to quote a figure that does not fit your event."
          />
          <div className="factor-grid">
            {factors.map((factor) => (
              <article key={factor.title} className="factor">
                <h3>{factor.title}</h3>
                <p>{factor.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--ice" aria-labelledby="confirm-title">
        <div className="container split">
          <div>
            <h2 id="confirm-title" className="h2">
              What we confirm before you commit
            </h2>
            <p className="lead">Nothing is agreed until it is written down with you. These are the points we confirm together.</p>
          </div>
          <ul className="check-list">
            {confirmed.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section" aria-labelledby="onboarding-title">
        <div className="container split">
          <h2 id="onboarding-title" className="h2">
            Set-up and support
          </h2>
          <div className="prose">
            <p>
              Set-up, configuration and support are agreed with you when you talk to our team. We describe what will happen before the
              event, and who you will speak to.
            </p>
            <p>
              If you already know the date and format of your event, include them in your enquiry. That makes the first conversation
              shorter.
            </p>
          </div>
        </div>
      </section>

      <FaqSection id="pricing-faq" items={faqs} />

      <CtaBand
        id="pricing-cta"
        title="Request a tailored quote."
        lead="Describe the event, the capabilities you need and the date. We will reply by email with the next step."
        primary={{ label: "Request a tailored quote", href: "/contact/" }}
        secondary={{ label: "Explore products", href: "/products/" }}
      />
    </>
  );
}
