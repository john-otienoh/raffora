import type { Metadata } from "next";
import { LegalLayout } from "@/components/legal-layout";
import { contact } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Terms of use",
  description: "The terms for using the Raffora website, including what it provides, what it does not do and the responsibilities of event organisers.",
  path: "/terms/"
});

export default function TermsPage() {
  return (
    <LegalLayout
      label="Terms of use"
      title="Terms of use"
      lead="These terms apply when you use the Raffora public website. They describe what the website is for, and what it is not. Agreements for using the platform are made separately, in writing."
    >
      <section className="legal-section">
        <h2>1. About these terms</h2>
        <p>
          By using this website you agree to these terms. If you do not agree, please do not use the website. Questions about them can be sent to{" "}
          <a href={`mailto:${contact.email}`}>{contact.email}</a>.
        </p>
      </section>

      <section className="legal-section">
        <h2>2. Information, not an offer</h2>
        <p>
          The website describes Raffora&apos;s products, solutions and approach. The information is general and may change. It is not an offer
          to supply a product, and it does not form an agreement. Any agreement for using the platform is made separately, in writing, and
          sets out the scope, the fees and the support for that agreement.
        </p>
      </section>

      <section className="legal-section">
        <h2>3. No payments on this website</h2>
        <p>
          This website does not take payments, sell tickets or accept donations. Any payment option for an event is set up for that event and
          described in its own agreement.
        </p>
      </section>

      <section className="legal-section">
        <h2>4. Responsibilities of event organisers</h2>
        <p>
          Raffora provides software tools for event operations, participation, prize draws and records. The organiser decides how those tools
          are used. The organiser is responsible for:
        </p>
        <ul>
          <li>making sure each raffle, prize draw, auction or fundraising activity complies with the laws, permits and event rules that apply to it;</li>
          <li>setting, publishing and applying the rules, including who is eligible;</li>
          <li>the accuracy of the participant, attendee and donor information it loads into the platform, and having the right to use it; and</li>
          <li>obtaining legal advice where needed before running an activity.</li>
        </ul>
      </section>

      <section className="legal-section">
        <h2>5. Acceptable use of this website</h2>
        <p>
          Do not use this website to break the law, to interfere with how it works, to attempt to access systems or information you are not
          allowed to access, or to send unwanted or harmful content through the contact form.
        </p>
      </section>

      <section className="legal-section">
        <h2>6. Content and images</h2>
        <p>
          The text, design and Raffora logo on this website belong to Raffora. Event images shown on this website are included to illustrate
          what the displays look like at real events. They remain the property of their owners. If you own an image shown here and want it
          removed, contact us and we will act on the request.
        </p>
      </section>

      <section className="legal-section">
        <h2>7. Links to other sites</h2>
        <p>
          The website links to social media profiles and may link to other sites. We do not control those sites and are not responsible for
          their content or practices.
        </p>
      </section>

      <section className="legal-section">
        <h2>8. No warranties and limits</h2>
        <p>
          The website is provided as it is. To the extent the law allows, Raffora does not exclude liability that cannot lawfully be excluded,
          and is not liable for indirect loss arising from use of the website. Nothing in these terms limits any right you have as a consumer
          under the law that applies to you.
        </p>
      </section>

      <section className="legal-section">
        <h2>9. Governing law</h2>
        <p>
          These terms are subject to the law that applies to them. The governing law and any dispute process for a particular agreement with
          Raffora are set out in that agreement.
        </p>
      </section>

      <section className="legal-section">
        <h2>10. Changes to these terms</h2>
        <p>We may update these terms. The date at the top shows when they were last changed.</p>
      </section>
    </LegalLayout>
  );
}
