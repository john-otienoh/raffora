import { articles } from "@/lib/articles";
import { products } from "@/lib/products";
import { solutions } from "@/lib/solutions";
import { contact } from "@/lib/site";
import { absoluteUrl } from "@/lib/seo";
import { articlePath, productPath, solutionPath } from "@/lib/routes";

// A plain-text guide for AI assistants and crawlers. It is built from the same content the pages show.
export const dynamic = "force-static";

export function GET() {
  const lines = [
    "# Raffora",
    "",
    "> Raffora is an all-in-one event technology platform that brings people, events and opportunities together through seamless ticketing, fundraising, auctions and audience engagement.",
    "",
    "Raffora covers event management, ticketing and registration, fundraising, auctions, raffles and prize draws, and audience engagement. Raffles and prize draws are one capability within the wider platform. Organisers are responsible for making sure each activity complies with applicable laws, permits and event rules.",
    "",
    "The website does not take payments, sell tickets or accept donations. Payment options depend on the integrations enabled for each event; ask the team before promising online payment.",
    "",
    "## Products",
    ...products.map((product) => `- [${product.title}](${absoluteUrl(productPath(product.slug))}): ${product.card}`),
    "",
    "## Solutions",
    ...solutions.map((solution) => `- [${solution.title}](${absoluteUrl(solutionPath(solution.slug))}): ${solution.card}`),
    "",
    "## Insights",
    ...articles.map((article) => `- [${article.title}](${absoluteUrl(articlePath(article.slug))}): ${article.excerpt}`),
    "",
    "## Company and trust",
    `- [About Raffora](${absoluteUrl("/about/")}): what Raffora is and how it approaches event technology.`,
    `- [Pricing](${absoluteUrl("/pricing/")}): pricing is agreed in a conversation; no prices are published.`,
    `- [Security](${absoluteUrl("/security/")}): access, records and the limits of those controls. No certifications are claimed.`,
    `- [Contact](${absoluteUrl("/contact/")}): phone ${contact.phoneDisplay}, email ${contact.email}.`,
    `- [Privacy policy](${absoluteUrl("/privacy/")}), [Terms of use](${absoluteUrl("/terms/")}), [Cookie policy](${absoluteUrl("/cookies/")})`,
    ""
  ];

  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" }
  });
}
