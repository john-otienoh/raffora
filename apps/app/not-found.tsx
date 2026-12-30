import Link from "next/link";

export default function NotFound() {
  return <main className="public-page not-found-page"><p className="section-kicker">Page not found</p><h1>This page is not here.</h1><p className="page-lede">The address may have changed or the page may not exist.</p><div className="page-actions"><Link className="button button-primary" href="/">Go to homepage</Link><Link className="button button-secondary" href="/products/">Explore products</Link></div></main>;
}
