import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page not found",
  description: "The page you were looking for is not on the Raffora website. Start again from the homepage or browse the products.",
  robots: { index: false, follow: true }
};

export default function NotFound() {
  return (
    <section className="section not-found">
      <div className="container not-found__inner">
        <p className="not-found__code" aria-hidden="true">
          404
        </p>
        <h1 className="h2">We could not find that page.</h1>
        <p className="lead">The link may be out of date. You can start again from the homepage, or go to one of these pages.</p>
        <div className="hero__actions">
          <Link href="/" className="button button--primary">
            Back to home
          </Link>
          <Link href="/products/" className="button button--outline">
            Explore products
          </Link>
          <Link href="/contact/" className="button button--outline">
            Talk to our team
          </Link>
        </div>
      </div>
    </section>
  );
}
