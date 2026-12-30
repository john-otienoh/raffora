import type { Metadata } from "next";
import { LegalLayout } from "@/components/legal-layout";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Cookie policy",
  description: "Which cookies and similar storage the Raffora website uses. It sets no cookies and uses no analytics or advertising tracking.",
  path: "/cookies/"
});

export default function CookiesPage() {
  return (
    <LegalLayout
      label="Cookie policy"
      title="Cookie policy"
      lead="This website sets no cookies. This page explains the one kind of storage it uses, and what would change if that ever changed."
    >
      <section className="legal-section">
        <h2>1. What we use</h2>
        <ul>
          <li>
            <strong>Cookies:</strong> this website does not set cookies.
          </li>
          <li>
            <strong>Analytics and advertising:</strong> this website uses no analytics, advertising or social tracking tools.
          </li>
          <li>
            <strong>Embedded third-party content:</strong> this website embeds no third-party videos, maps or widgets. Fonts, images and styles
            are served from the website itself.
          </li>
          <li>
            <strong>Local storage for the theme:</strong> if you choose light or dark theme, your choice is kept in your browser&apos;s local
            storage under the name <code>raffora-theme</code>. It stays on your device and is not sent to us.
          </li>
        </ul>
      </section>

      <section className="legal-section">
        <h2>2. Consent</h2>
        <p>
          Because the website sets no cookies that need your consent, it does not show a cookie banner. If we add analytics, advertising or
          any other non-essential cookies, we will ask for your consent first, and we will update this page to say what they do.
        </p>
      </section>

      <section className="legal-section">
        <h2>3. Managing storage</h2>
        <p>
          You can clear the theme choice at any time by clearing the site data for this website in your browser settings. The website then
          follows your device&apos;s light or dark setting. Your browser settings also let you block or delete other site data.
        </p>
      </section>

      <section className="legal-section">
        <h2>4. Questions</h2>
        <p>
          If you have a question about this policy, use the contact details on the <a href="/privacy/">privacy policy</a> page.
        </p>
      </section>
    </LegalLayout>
  );
}
