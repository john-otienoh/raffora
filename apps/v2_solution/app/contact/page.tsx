import type { Metadata } from "next";
import { ContactForm } from "@/components/contact-form";
import { enquiryTypes } from "@/lib/enquiry";
import { Breadcrumbs, FaqSection, PageHero } from "@/components/primitives";
import { CopyButton } from "@/components/small-actions";
import { contact, socials } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Contact",
  description:
    "Talk to the Raffora team about product demonstrations, pricing, event requirements, partnerships, support or general enquiries. Call +254 758 348 687 or email hello@raffora.co.ke.",
  path: "/contact/"
});

const faqs = [
  {
    question: "What should I include in my enquiry?",
    answer:
      "Your name, a work email, the type of enquiry and a short message about your event. Dates, the rough size of the event and the capabilities you are interested in help us prepare."
  },
  {
    question: "Do I need an account to get in touch?",
    answer: "No. Enquiries do not require an account."
  },
  {
    question: "What happens after I send the email?",
    answer: "Our team reads it and replies by email. This page does not promise a response time."
  },
  {
    question: "Will my details be shared?",
    answer: "We use your details to reply to your enquiry. The privacy policy explains how they are handled, and what you can ask us to do with them."
  },
  {
    question: "Can I call instead?",
    answer: `Yes. Call ${contact.phoneDisplay}. You can also email ${contact.email}.`
  }
];

export default function ContactPage() {
  return (
    <>
      <div className="container">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Contact" }]} />
      </div>

      <PageHero
        tone="ice"
        titleId="page-title"
        eyebrow="Contact"
        title="Talk to the Raffora team about your event."
        lead="Product demonstrations, pricing, event requirements, partnerships, investor enquiries, support and general questions are all welcome. Tell us what you are planning."
        actions={
          <>
            <a href="#enquiry" className="button button--primary">
              Send an enquiry
            </a>
            <a href={`tel:${contact.phoneHref}`} className="button button--outline">
              Call {contact.phoneDisplay}
            </a>
          </>
        }
      />

      <section className="section" aria-labelledby="types-title">
        <div className="container">
          <h2 id="types-title" className="h3-plain">
            Enquiry types we handle
          </h2>
          <ul className="chip-list" aria-label="Enquiry types">
            {enquiryTypes.map((type) => (
              <li key={type} className="chip-list__item">
                {type}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section--ice" id="enquiry" aria-labelledby="enquiry-title">
        <div className="container contact-layout">
          <h2 id="enquiry-title" className="sr-only">
            Enquiry form and direct contact
          </h2>
          <ContactForm />

          <aside className="contact-card" aria-labelledby="direct-title">
            <h3 id="direct-title">Direct contact</h3>
            <dl className="contact-list">
              <div>
                <dt>Phone</dt>
                <dd>
                  <a href={`tel:${contact.phoneHref}`}>{contact.phoneDisplay}</a>
                  <CopyButton value={contact.phoneDisplay} label="Copy phone number" />
                </dd>
              </div>
              <div>
                <dt>Email</dt>
                <dd>
                  <a href={`mailto:${contact.email}`}>{contact.email}</a>
                  <CopyButton value={contact.email} label="Copy email address" />
                </dd>
              </div>
              <div>
                <dt>Social</dt>
                <dd>
                  <ul className="contact-social">
                    {socials.map((social) => (
                      <li key={social.label}>
                        <a href={social.href} target="_blank" rel="noopener noreferrer">
                          {social.label}
                          <span className="sr-only"> (opens in a new tab)</span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </dd>
              </div>
            </dl>

            <h3 className="contact-card__next">What happens next</h3>
            <p>
              We read each enquiry and reply by email. If your question is about a specific event, we may ask for the date, format and
              the capabilities you have in mind before we talk.
            </p>
          </aside>
        </div>
      </section>

      <FaqSection id="contact-faq" items={faqs} lead="Answers to the questions we are asked most often before a first conversation." />

      <section className="section section--cobalt" aria-labelledby="closing-title">
        <div className="container cta-band">
          <div>
            <h2 id="closing-title" className="h2 h2--large">
              Prefer to talk? Call or email the team.
            </h2>
            <p className="lead">
              You do not need to fill in the form. Call {contact.phoneDisplay} or email {contact.email}.
            </p>
          </div>
          <div className="cta-band__actions">
            <a href={`tel:${contact.phoneHref}`} className="button button--light">
              Call {contact.phoneDisplay}
            </a>
            <a href={`mailto:${contact.email}`} className="button button--ghost-light">
              Email {contact.email}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
