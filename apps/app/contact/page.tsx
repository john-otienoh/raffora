import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata(
  "Contact",
  "Send Raffora an enquiry about a product demonstration, pricing, event requirements, partnerships or general questions.",
  "/contact/"
);

const email = process.env.NEXT_PUBLIC_CONTACT_EMAIL;
const contactUrl = process.env.NEXT_PUBLIC_CONTACT_URL;

export default function Page() {
  return (
    <main className="public-page">
      <header className="page-hero">
        <div className="page-hero-copy">
          <p className="section-kicker">Contact</p>
          <h1>Tell us about the event.</h1>
          <p className="page-lede">Use this page for a product demonstration, pricing, event requirements, partnership, investor, support or general enquiry.</p>
          {contactUrl && <div className="page-actions"><a className="button button-primary" href={contactUrl}>Open contact form</a></div>}
        </div>
        <aside className="page-hero-note">
          <span className="hero-note-symbol" aria-hidden="true">↗</span>
          <p>{email || contactUrl ? "Enquiry routing is configured from the project environment." : "Set a monitored contact destination before visitors can send an enquiry."}</p>
        </aside>
      </header>

      <section className="public-section contact-layout">
        <div>
          <h2>What to include</h2>
          <p>Share the event format, approximate timing and the work your team needs to cover. Please do not send participant lists or sensitive personal data through a general enquiry.</p>
          <h3>Enquiry types</h3>
          <ul className="contact-types">
            <li>Product demonstration</li><li>Pricing</li><li>Event requirement</li>
            <li>Partnership or investor enquiry</li><li>Support or general question</li>
          </ul>
        </div>
        <div className="contact-form-card">
          {email ? <>
            <p className="section-kicker">Send an enquiry</p>
            <h2>Start a message to Raffora.</h2>
            <p>Your mail app will open with the enquiry details. Review the message and send it from there.</p>
            <form action={`mailto:${email}`} method="post" encType="text/plain">
              <label>Name<input name="Name" autoComplete="name" required /></label>
              <label>Work email<input type="email" name="Email" autoComplete="email" required /></label>
              <label>Enquiry type<select name="Enquiry type" defaultValue="Product demonstration"><option>Product demonstration</option><option>Pricing</option><option>Event requirement</option><option>Partnership</option><option>Investor enquiry</option><option>Support</option><option>General enquiry</option></select></label>
              <label>Organisation <span>(optional)</span><input name="Organisation" autoComplete="organization" /></label>
              <label>Role <span>(optional)</span><input name="Role" autoComplete="organization-title" /></label>
              <label>Phone <span>(optional)</span><input name="Phone" type="tel" autoComplete="tel" /></label>
              <label>Event type <span>(optional)</span><select name="Event type" defaultValue=""><option value="">Choose if relevant</option><option>Annual general meeting</option><option>Conference or event</option><option>Corporate event</option><option>Fundraising event</option><option>Other</option></select></label>
              <label>Estimated event size <span>(optional)</span><input name="Estimated event size" inputMode="numeric" /></label>
              <label>Message<textarea name="Message" rows={5} required /></label>
              <button className="button button-primary" type="submit">Open email draft</button>
            </form>
          </> : contactUrl ? <>
            <p className="section-kicker">Contact form configured</p>
            <h2>Use the contact form link.</h2>
            <p>The configured contact form opens from the button at the top of this page. No enquiry data is stored by this website.</p>
          </> : <>
            <p className="section-kicker">Contact route not configured</p>
            <h2>The enquiry form needs a destination.</h2>
            <p>The project does not yet contain a monitored public email address or contact URL. Set <code>NEXT_PUBLIC_CONTACT_EMAIL</code> or <code>NEXT_PUBLIC_CONTACT_URL</code> in the environment to enable this page’s send action.</p>
          </>}
        </div>
      </section>

      <section className="public-section public-section-soft">
        <h2>What happens next</h2>
        <p>Raffora has not published a response-time commitment. Once the contact destination is configured, enquiries can be reviewed by the team that monitors it.</p>
      </section>
    </main>
  );
}
