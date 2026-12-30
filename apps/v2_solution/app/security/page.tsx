import type { Metadata } from "next";
import Link from "next/link";
import { ArrowIcon } from "@/components/icons";
import { Breadcrumbs, CtaBand, FaqSection, PageHero, SectionHead } from "@/components/primitives";
import { contact } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Security",
  description:
    "How Raffora approaches access, organisation separation and draw records, and where those controls stop. No certifications are claimed on this page.",
  path: "/security/"
});

const principles = [
  { title: "Least privilege", body: "Team members get the access their role needs for the events they work on, and no more." },
  { title: "Organisation separation", body: "Each organisation's events and records are kept apart from other organisations' data." },
  { title: "Careful configuration", body: "Settings that could expose data are kept out of the public website and are not published in front-end code." },
  { title: "Sensitive information handled with care", body: "Participant and donor details are shown only to the people who need them, and are not shown on the audience display." },
  { title: "Traceable activity", body: "Changes to draw records are recorded, so an operator's action can be reviewed afterwards." }
];

const faqs = [
  {
    question: "How is organisation data separated?",
    answer: "Each organisation has its own workspace, and its events, participants and records are kept apart from other organisations."
  },
  {
    question: "How are user permissions managed?",
    answer: "Team members are given a role, and the role sets what they can see and change. Ask our team for the details of how roles are set up for your agreement."
  },
  {
    question: "Is data encrypted?",
    answer: "This page does not describe encryption in detail. Ask our team for the current details of how data is protected in transit and at rest, and we will answer for your agreement."
  },
  {
    question: "How are backups handled?",
    answer: "Backup frequency, retention and restore arrangements are confirmed with you. Ask our team for the details that apply to your agreement."
  },
  {
    question: "Does Raffora hold security certifications?",
    answer: "This page does not claim any certification, compliance status or independent audit. If your security team needs evidence, ask us and we will respond to that request directly."
  }
];

export default function SecurityPage() {
  return (
    <>
      <div className="container">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Security" }]} />
      </div>

      <PageHero
        tone="midnight"
        titleId="page-title"
        eyebrow="Trust and security"
        title="Protect the event and the information behind it."
        lead="This page explains the controls Raffora uses, and where those controls stop. It does not claim certifications, audits or guarantees."
        actions={
          <Link href="/contact/" className="button button--primary">
            Ask a security question <ArrowIcon />
          </Link>
        }
      />

      <section className="section" aria-labelledby="principles-title">
        <div className="container">
          <SectionHead id="principles-title" title="Principles we design for" lead="These describe how the platform is meant to behave. Your agreement sets out the detail for your event." />
          <ul className="principles principles--light">
            {principles.map((principle) => (
              <li key={principle.title}>
                <h3>{principle.title}</h3>
                <p>{principle.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section--ice" aria-labelledby="records-title">
        <div className="container split">
          <div>
            <h2 id="records-title" className="h2">
              Draw records and what they prove
            </h2>
            <p className="lead">
              Draw records use a SHA-256 record chain. If a stored record is changed, the chain no longer matches and the change can be
              detected when the chain is checked.
            </p>
          </div>
          <div className="prose">
            <p>
              That is useful evidence of a change. It is not independent auditing, a certification, or an immutable server-side audit log.
              Organisers still need their own rules and their own record keeping.
            </p>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="website-title">
        <div className="container split">
          <h2 id="website-title" className="h2">
            This public website
          </h2>
          <div className="prose">
            <p>
              The public website loads its fonts, images and styles from its own server. It uses no third-party advertising or analytics,
              and it sets no cookies. The contact form does not send data to a Raffora server: it prepares an email in your own email app.
            </p>
            <p>
              Report a security concern by emailing <a href={`mailto:${contact.email}?subject=Security`}>{contact.email}</a> with
              &quot;Security&quot; in the subject line.
            </p>
          </div>
        </div>
      </section>

      <section className="section section--midnight" aria-labelledby="not-claimed-title">
        <div className="container split">
          <h2 id="not-claimed-title" className="h2">
            What this page does not claim
          </h2>
          <ul className="check-list check-list--light">
            <li>No certifications, such as ISO 27001 or SOC 2</li>
            <li>No compliance status, such as PCI DSS or GDPR certification</li>
            <li>No independent audit or penetration test result</li>
            <li>No uptime or availability guarantee</li>
          </ul>
        </div>
      </section>

      <FaqSection id="security-faq" items={faqs} lead="Direct answers to the questions security teams ask most often." />

      <CtaBand
        id="security-cta"
        title="Have a security or compliance question?"
        lead="Send it to our team. We will answer for the platform and for your agreement, and say clearly what is in place."
        primary={{ label: "Contact our team", href: "/contact/" }}
        secondary={{ label: "Read the privacy policy", href: "/privacy/" }}
      />
    </>
  );
}
