import type { Metadata } from "next";
import { LegalLayout } from "@/components/legal-layout";
import { contact } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Privacy policy",
  description: "How Raffora handles personal information on this website and in enquiries, and the choices you have about your details.",
  path: "/privacy/"
});

export default function PrivacyPage() {
  return (
    <LegalLayout
      label="Privacy policy"
      title="Privacy policy"
      lead="This policy explains what personal information this website handles, why, and what you can ask us to do about it. It is a plain summary, not a substitute for legal advice."
    >
      <section className="legal-section">
        <h2>1. Who we are</h2>
        <p>
          This policy covers the Raffora public website and the enquiries you send through it. You can contact us at{" "}
          <a href={`mailto:${contact.email}`}>{contact.email}</a> or on <a href={`tel:${contact.phoneHref}`}>{contact.phoneDisplay}</a>.
        </p>
      </section>

      <section className="legal-section">
        <h2>2. What we handle</h2>
        <ul>
          <li>
            <strong>Enquiry details you choose to type.</strong> On the contact form these are your name, work email, type of enquiry,
            and, if you add them, your organisation, role, phone number, event type and message. Consent is recorded only as the checkbox you tick.
          </li>
          <li>
            <strong>Your theme choice.</strong> If you switch between light and dark themes, the choice is kept in your browser&apos;s
            local storage on your own device. It is not sent to us.
          </li>
          <li>
            <strong>Standard server records.</strong> The hosting provider may keep basic server logs, which can include the page requested,
            the time and an IP address, to keep the site running and secure.
          </li>
        </ul>
      </section>

      <section className="legal-section">
        <h2>3. How the contact form works</h2>
        <p>
          The contact form does not send your details to a Raffora server. When you submit it, your own email app opens with a draft
          addressed to {contact.email}. Your details reach us only when you send that email. Until then, the draft stays in your email
          app, and you can change or discard it.
        </p>
      </section>

      <section className="legal-section">
        <h2>4. How we use your details</h2>
        <ul>
          <li>To reply to your enquiry and to explain our products, pricing and next steps.</li>
          <li>To keep the records of a conversation that we need to respond properly.</li>
          <li>To keep this website running and secure.</li>
        </ul>
        <p>We do not use this website for advertising or analytics tracking.</p>
      </section>

      <section className="legal-section">
        <h2>5. Legal basis</h2>
        <p>
          We handle enquiry details on the basis of your consent, which you give by ticking the checkbox, and where it is needed to answer
          your enquiry or to take steps you ask for before entering into an agreement. You can withdraw consent at any time by contacting us.
        </p>
      </section>

      <section className="legal-section">
        <h2>6. Who sees your details</h2>
        <p>
          We do not sell personal information. Your details are seen by the Raffora team that replies to you, and by the email and hosting
          providers needed to deliver messages and run the website. We share details with other parties only where the law requires it.
        </p>
      </section>

      <section className="legal-section">
        <h2>7. How long we keep enquiry details</h2>
        <p>
          We keep enquiry emails for as long as they are needed to answer you and to keep a record of the conversation. After that we delete
          them or remove details that identify you, unless the law requires us to keep them longer.
        </p>
      </section>

      <section className="legal-section">
        <h2>8. Your rights</h2>
        <p>You can ask us to:</p>
        <ul>
          <li>tell you what personal information we hold about you;</li>
          <li>correct information that is wrong;</li>
          <li>delete your information, where the law allows;</li>
          <li>stop using your information for a purpose you object to; or</li>
          <li>withdraw consent you have given.</li>
        </ul>
        <p>
          Contact us using the details above. Where the Kenyan Data Protection Act, 2019 applies, you can also complain to the Office of the
          Data Protection Commissioner in Kenya.
        </p>
      </section>

      <section className="legal-section">
        <h2>9. Links to other sites</h2>
        <p>
          This website links to our social media profiles. Those services have their own privacy policies, which apply once you leave this
          website.
        </p>
      </section>

      <section className="legal-section">
        <h2>10. Changes to this policy</h2>
        <p>We update this page when our practices change, and show the date of the latest update at the top.</p>
      </section>
    </LegalLayout>
  );
}
