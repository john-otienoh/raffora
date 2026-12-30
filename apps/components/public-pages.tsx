import type { ReactNode } from "react";
import {
  Article,
  Product,
  Solution,
  articlePath,
  articles,
  getArticle,
  getProduct,
  productPath,
  products,
  solutionPath,
  solutions
} from "@/lib/site-content";

export function ArrowMark() {
  return <svg aria-hidden="true" viewBox="0 0 20 20" className="button-arrow"><path d="M3.5 10h12m-5-5 5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}

export function Breadcrumbs({ items }: { items: { label: string; href?: string }[] }) {
  return <nav className="breadcrumbs" aria-label="Breadcrumb"><ol><li><a href="/">Home</a></li>{items.map((item, index) => <li key={`${item.label}-${index}`} aria-current={index === items.length - 1 ? "page" : undefined}>{item.href ? <a href={item.href}>{item.label}</a> : <span>{item.label}</span>}</li>)}</ol></nav>;
}

export function PageHero({
  eyebrow,
  title,
  description,
  primary = "Talk to our team",
  primaryHref = "/contact/",
  secondary = "Explore products",
  secondaryHref = "/products/",
  badge
}: {
  eyebrow: string;
  title: string;
  description: string;
  primary?: string;
  primaryHref?: string;
  secondary?: string;
  secondaryHref?: string;
  badge?: string;
}) {
  return <header className="page-hero"><div className="page-hero-copy"><p className="section-kicker">{eyebrow}</p><h1>{title}</h1><p className="page-lede">{description}</p><div className="page-actions"><a className="button button-primary" href={primaryHref}>{primary}<ArrowMark /></a>{secondary && <a className="button button-secondary" href={secondaryHref}>{secondary}</a>}</div></div>{badge && <aside className="page-hero-note"><span className="hero-note-symbol" aria-hidden="true">↗</span><p>{badge}</p></aside>}</header>;
}

export function SectionHeading({ kicker, title, body }: { kicker?: string; title: string; body?: string }) {
  return <div className="page-section-heading">{kicker && <p className="section-kicker">{kicker}</p>}<h2>{title}</h2>{body && <p>{body}</p>}</div>;
}

function Availability({ value }: { value: Product["availability"] }) {
  return <span className={`availability-pill ${value === "Available" ? "availability-live" : "availability-roadmap"}`}>{value === "Available" ? "Available now" : "In development"}</span>;
}

export function ProductCards({ items = products }: { items?: Product[] }) {
  return <div className="public-card-grid product-card-grid">{items.map((item, index) => <article className="public-card" key={item.slug}><div className="public-card-top"><span className="public-card-number">{String(index + 1).padStart(2, "0")}</span><Availability value={item.availability} /></div><h3>{item.title}</h3><p>{item.short}</p><a className="card-link" href={productPath(item.slug)}>Explore {item.title}<ArrowMark /></a></article>)}</div>;
}

export function SolutionCards({ items = solutions }: { items?: Solution[] }) {
  return <div className="public-card-grid solution-card-grid">{items.map((item, index) => <a className="public-card solution-public-card" href={solutionPath(item.slug)} key={item.slug}><span className="public-card-number">0{index + 1}</span><h3>{item.title}</h3><p>{item.short}</p><span className="card-link">View solution <ArrowMark /></span></a>)}</div>;
}

export function ArticleCards({ items = articles, limit }: { items?: Article[]; limit?: number }) {
  return <div className="public-card-grid article-card-grid">{items.slice(0, limit).map((article) => <article className="public-card article-public-card" key={article.slug}><div className="article-card-meta"><span>{article.category}</span><span className="draft-mark">Editorial draft</span></div><h3>{article.title}</h3><p>{article.excerpt}</p><p className="article-read-time">{article.readMinutes} min read</p><a className="card-link" href={articlePath(article.slug)}>Read article<ArrowMark /></a></article>)}</div>;
}

export function TextLink({ href, children }: { href: string; children: ReactNode }) {
  return <a className="text-link" href={href}>{children}<ArrowMark /></a>;
}

export function Callout({ title, body, label = "Talk to our team" }: { title: string; body: string; label?: string }) {
  return <section className="page-callout"><div><p className="section-kicker">Next step</p><h2>{title}</h2><p>{body}</p></div><a className="button button-primary" href="/contact/">{label}<ArrowMark /></a></section>;
}

export function FaqList({ items }: { items: { question: string; answer: string }[] }) {
  return <div className="public-faq">{items.map((item) => <details className="public-faq-item" key={item.question}><summary>{item.question}<span aria-hidden="true" /></summary><p>{item.answer}</p></details>)}</div>;
}

export function ProductsOverview() {
  const steps = [
    ["Set up", "Add the event details and choose its branding."],
    ["Prepare", "Add participants, prizes and draw rules."],
    ["Present", "Run the draw from the operator view and show it to the room."],
    ["Review", "Check winner status and export draw records."]
  ];
  return <main className="public-page"><PageHero eyebrow="The Raffora platform" title="Event tools, built around the work organisers do." description="Raffora brings event management, registration, fundraising, auctions, raffles and audience engagement into one product direction. The raffle app is available today; the other product areas are at different stages of development." primary="Discuss your event" secondary="View solutions" secondaryHref="/solutions/" badge="Current app: event-branded raffle projects, participant and prize preparation, live draws and results." /><section className="public-section"><SectionHeading kicker="Current workflow" title="What the raffle app does today" body="Raffora’s current product is focused on preparing and running event prize draws." /><div className="step-grid">{steps.map(([title, body], index) => <article className="step-card" key={title}><span>0{index + 1}</span><h3>{title}</h3><p>{body}</p></article>)}</div></section><section className="public-section"><SectionHeading kicker="Six product areas" title="See what is available and what is being built." body="Each page describes the current app and the wider product direction separately." /><ProductCards /></section><section className="public-section public-section-soft"><SectionHeading kicker="For different event formats" title="Start with the event you are planning." /><SolutionCards /></section><section className="public-section"><SectionHeading kicker="Common questions" title="A clear picture of the platform." /><FaqList items={[{ question: "Can we use only one product area?", answer: "The current app is focused on event raffle operations. The broader platform is planned as separate capabilities that can fit the event's needs." }, { question: "Can multiple events be managed?", answer: "The raffle app supports multiple raffle projects. Separate organisation accounts and shared team access are not implemented." }, { question: "Can different staff members have different permissions?", answer: "No. Role-based access is part of the platform roadmap." }, { question: "Which capabilities are live today?", answer: "Raffle project setup, participant and ticket imports, prize and round preparation, draw controls, a separate projector display and results exports are available in the current app." }, { question: "How can we discuss a demonstration?", answer: "Use the contact page to send an enquiry. The public contact destination still needs to be configured." }]} /></section><Callout title="Talk through the event you need to run." body="Share the event format and the work your team needs help with. We can clarify which parts of Raffora are available today." /></main>;
}

export function SolutionsOverview() {
  const matrix = [
    ["Annual General Meetings", "Event management", "Registration", "Prize draws"],
    ["Conferences & Events", "Event management", "Ticketing", "Audience engagement"],
    ["Corporate Events", "Event management", "Registration", "Prize draws"],
    ["Fundraising Events", "Fundraising", "Auctions", "Prize draws"]
  ];
  return <main className="public-page"><PageHero eyebrow="Solutions" title="Plan around the event in front of you." description="Start with the format, participants and event-day tasks. Raffora’s current app supports prize draw operations; wider registration, fundraising and engagement workflows remain in development." primary="Discuss an event" secondary="Explore products" secondaryHref="/products/" /><section className="public-section"><SectionHeading kicker="Choose an event type" title="Different events need different tools." /><SolutionCards /></section><section className="public-section public-section-soft"><SectionHeading kicker="Product fit" title="A starting point for each event format." body="The table shows planned product areas as well as the current raffle app. It is a product direction, not a list of live integrations." /><div className="matrix-wrap"><table className="product-matrix"><thead><tr><th scope="col">Event</th><th scope="col">Relevant product areas</th><th scope="col">Current status</th></tr></thead><tbody>{matrix.map((row) => <tr key={row[0]}><th scope="row"><a href={solutionPath(solutions[matrix.indexOf(row)].slug)}>{row[0]}</a></th><td>{row.slice(1, 3).join(" · ")} · {row[3]}</td><td><span className="availability-pill availability-live">Prize draws available</span><span className="matrix-note">Other listed areas are planned</span></td></tr>)}</tbody></table></div></section><section className="public-section"><SectionHeading kicker="A shared planning sequence" title="Get the event basics clear first." /><div className="step-grid">{["Define the event and its audience", "Choose the work that needs a tool", "Assign owners and prepare a fallback", "Review the records after the event"].map((text, index) => <article className="step-card" key={text}><span>0{index + 1}</span><h3>{text}</h3><p>Keep the workflow clear for the people who will operate it and the people taking part.</p></article>)}</div></section><section className="public-section"><SectionHeading kicker="Questions" title="Before you plan the setup." /><FaqList items={[{ question: "Can Raffora handle different event formats?", answer: "The current raffle app can be configured for different event prize draws. Broader event workflows are still in development." }, { question: "Can we choose only the capabilities we need?", answer: "The broader product direction is modular. Commercial packaging and availability have not been finalised." }, { question: "Can a team manage several events?", answer: "Multiple raffle projects are supported. Company workspaces and staff accounts are planned." }]} /></section><Callout title="Bring us a real event scenario." body="Tell us what the team needs to prepare, manage and record. We will be clear about what the current app can cover." /></main>;
}

export function ProductDetail({ product }: { product: Product }) {
  const related = product.related.map(getProduct).filter((item): item is Product => Boolean(item));
  return <main className="public-page"><div className="page-breadcrumb-wrap"><Breadcrumbs items={[{ label: "Products", href: "/products/" }, { label: product.title }]} /></div><PageHero eyebrow={`Product · ${product.availability === "Available" ? "Available now" : "In development"}`} title={product.title} description={product.description} primary={`Discuss ${product.title}`} secondary="All products" secondaryHref="/products/" badge={product.availability === "Available" ? "Available in the current Raffora raffle app." : "This capability is part of the wider platform roadmap."} /><section className="public-section public-split"><div><SectionHeading kicker="The organiser's work" title="Keep the process clear from setup to review." body={product.challenge} /></div><div className="feature-column"><h3>In the current app</h3><ul>{product.current.map((item) => <li key={item}>{item}</li>)}</ul></div></section><section className="public-section public-section-soft"><SectionHeading kicker="Workflow" title="How this product area fits an event." /><div className="step-grid">{product.workflow.map((step, index) => <article className="step-card" key={step.title}><span>0{index + 1}</span><h3>{step.title}</h3><p>{step.body}</p></article>)}</div></section><section className="public-section public-split"><div><SectionHeading kicker="Product status" title="Current capabilities and planned work." body="The roadmap below describes intended product work, not features available in the current app." /></div><div className="feature-column feature-column-roadmap"><h3>Planned</h3><ul>{product.roadmap.map((item) => <li key={item}>{item}</li>)}</ul></div></section><section className="public-section"><SectionHeading kicker="Related products" title="Other parts of the event workflow." /><ProductCards items={related} /></section><section className="public-section"><SectionHeading kicker="Questions" title={`About ${product.title.toLowerCase()}.`} /><FaqList items={product.questions} /></section><Callout title={`Discuss ${product.title.toLowerCase()} for your event.`} body="Describe the workflow and the people who need to use it. We will explain what is available now and what is still being built." label={`Discuss ${product.title}`} /></main>;
}

export function SolutionDetail({ solution }: { solution: Solution }) {
  const related = solution.productSlugs.map(getProduct).filter((item): item is Product => Boolean(item));
  return <main className="public-page"><div className="page-breadcrumb-wrap"><Breadcrumbs items={[{ label: "Solutions", href: "/solutions/" }, { label: solution.title }]} /></div><PageHero eyebrow="Event format" title={solution.title} description={solution.description} primary={`Discuss your ${solution.title.toLowerCase()}`} secondary="All solutions" secondaryHref="/solutions/" /><section className="public-section public-split"><div><SectionHeading kicker="The work to coordinate" title="Make the event-day responsibilities visible." body={solution.challenge} /></div><div className="step-card solution-note-card"><span>NOTE</span><p>Formal, legal, payment or governance requirements need their own confirmed process. Raffora’s current raffle app does not replace those systems.</p></div></section><section className="public-section public-section-soft"><SectionHeading kicker="Event workflow" title="A practical order for the work." /><div className="step-grid">{solution.workflow.map((step, index) => <article className="step-card" key={step.title}><div className="step-card-status"><span>0{index + 1}</span>{step.status && <em className={step.status === "Planned" ? "status-tag-planned" : "status-tag-live"}>{step.status}</em>}</div><h3>{step.title}</h3><p>{step.body}</p></article>)}</div></section><section className="public-section"><SectionHeading kicker="Relevant product areas" title="Choose the parts that fit." body="A product link does not mean that every listed capability is available today." /><ProductCards items={related} /></section><section className="public-section"><SectionHeading kicker="Questions" title="Before you plan the event." /><FaqList items={solution.faq} /></section><Callout title={`Plan your ${solution.title.toLowerCase()}.`} body="Share the event format and the tasks your team needs to cover. We can map those needs to the current product and roadmap." /></main>;
}

export function PricingPage() {
  return <main className="public-page"><PageHero eyebrow="Pricing" title="Pricing details are still being finalised." description="Raffora has not published rates, event limits, transaction fees or support tiers. We can discuss your event requirements without guessing at a price." primary="Ask about pricing" secondary="See current capabilities" secondaryHref="/products/raffles-prize-draws/" badge="No published prices or plan limits yet." /><section className="public-section"><SectionHeading kicker="What we can discuss" title="Bring the details that shape your setup." body="A useful pricing conversation starts with the event and the work involved. These are discussion points, not confirmed pricing rules." /><div className="step-grid">{[["Event format", "AGM, conference, company event or fundraiser."], ["Event schedule", "One event or a recurring programme through the year."], ["Raffle requirements", "Entrant list, prize rounds, audience display and result records."], ["Platform needs", "Registration, payments and other roadmap capabilities, if relevant."]].map(([title, body], index) => <article className="step-card" key={title}><span>0{index + 1}</span><h3>{title}</h3><p>{body}</p></article>)}</div></section><section className="public-section public-section-soft"><SectionHeading kicker="Common questions" title="What is not published yet." /><FaqList items={[{ question: "Is Raffora priced per event or per organisation?", answer: "The commercial model has not been finalised." }, { question: "Are setup or onboarding fees charged?", answer: "No confirmed onboarding or setup fees are available to publish." }, { question: "What are the payment processing costs?", answer: "Raffora does not currently process payments. Provider and transaction costs cannot be quoted as part of a live payment integration." }, { question: "Can we request a custom setup?", answer: "You can describe your requirements through the contact page. Product availability and any commercial terms need to be confirmed directly." }]} /></section><Callout title="Ask for a pricing conversation." body="Tell us about your event, timing and the product areas you need. The public contact destination needs to be configured before the enquiry can be sent." label="Contact the team" /></main>;
}

export function AboutPage() {
  return <main className="public-page"><PageHero eyebrow="About Raffora" title="Built from the practical work of running a live draw." description="Raffora is developing an event technology platform around event operations and participation. Its current product is a raffle management app shaped by a real AGM event workflow." primary="Talk to our team" secondary="Explore the platform" secondaryHref="/products/" badge="People. Moments. Possibilities." /><section className="public-section public-split"><div><SectionHeading kicker="The problem" title="Event work spreads across too many places." /></div><div className="about-copy"><p>Participant lists, event details, prize inventories and draw results can end up in separate files and messages. On event day, the team still needs to know which list is current and what happens after a result is shown.</p><p>Raffora starts with a focused raffle workflow: prepare participants and prizes, configure rounds, run the draw and keep records available for review.</p></div></section><section className="public-section public-section-soft"><SectionHeading kicker="How we approach the product" title="Make the next action clear." body="A useful event tool should support the operator, give participants the information they need and leave a record the team can review." /><div className="principle-grid">{[["Use precise records", "Keep participant, prize and winner information organised for the people running the event."], ["Show product status", "Describe current features and planned work separately."], ["Design for the room", "Treat the projector view and the operator controls as different event needs."], ["Build in steps", "Add broader event workflows around the working raffle product."]].map(([title, body]) => <article className="principle-card" key={title}><h3>{title}</h3><p>{body}</p></article>)}</div></section><section className="public-section"><SectionHeading kicker="Product direction" title="From raffle operations toward a wider event platform." body="The project notes identify organisation accounts, registration, payments, fundraising, auctions and general engagement as future work. They are not represented here as live functionality." /><ProductCards /></section><section className="public-section about-context"><SectionHeading kicker="Built with local event work in mind" title="Event needs vary by organisation and place." body="Raffora's first working context is an aviation association AGM raffle. Other event formats and markets bring different requirements, connectivity conditions and rules. Those need to be considered with the people running each event, rather than assumed from a single template." /></section><Callout title="Tell us what your event needs." body="We can talk through the current raffle workflow and the product direction." /></main>;
}

export function SecurityPage() {
  const sections = [
    ["Current raffle operation", "Winner selection uses the browser's cryptographic random number support when available. The app disables drawing when secure random generation is unavailable. This describes the current client-side draw workflow; it is not a claim of independent verification."],
    ["Draw records", "The current app stores draw results and generates a SHA-256 hash chain with an integrity check. The project notes explicitly distinguish this from an independently maintained, immutable server-side audit log."],
    ["Audience display", "The projector view receives a separate display-safe snapshot instead of the full participant database. It is designed for the event screen and does not provide staff account permissions."],
    ["Accounts and organisation data", "Multi-company accounts, organisation-level data isolation and role-based access are not implemented in the current app. They are part of the platform roadmap."],
    ["Hosting and data controls", "Hosting region, encryption at rest, retention periods, backup frequency, recovery targets and production infrastructure controls have not been confirmed in the project notes. No certification or compliance claim is made here."],
    ["Payments and third parties", "No ticket sales or payment gateway is integrated in the current app. Provider security and payment handling cannot be described as live Raffora controls."],
    ["Questions and disclosure", "A monitored security contact and a formal disclosure process have not been supplied. Use the contact page for a general enquiry once its public destination has been configured."]
  ];
  return <main className="public-page"><PageHero eyebrow="Trust and security" title="A factual view of the current controls." description="Raffora’s current app is a client-side raffle workflow with optional cloud persistence in its original environment. The full multi-organisation security model is still planned." primary="Ask a security question" secondary="View current products" secondaryHref="/products/" badge="No certification or independent security audit is claimed." /><section className="public-section"><SectionHeading kicker="What is implemented and what is not" title="Security information should match the product." body="The project notes describe the current raffle application and identify the controls that still need a production backend." /><div className="security-list">{sections.map(([title, body], index) => <article className="security-item" key={title}><span>{String(index + 1).padStart(2, "0")}</span><div><h3>{title}</h3><p>{body}</p></div></article>)}</div></section><section className="public-section public-section-soft"><SectionHeading kicker="Frequently asked" title="Direct answers about security." /><FaqList items={[{ question: "Is Raffora ISO 27001 or SOC 2 certified?", answer: "No certification has been provided or verified, so Raffora does not claim either." }, { question: "Are organisation workspaces isolated?", answer: "Separate organisation workspaces are not implemented in the current app." }, { question: "Is data encrypted at rest?", answer: "The project notes do not confirm the current hosting or encryption-at-rest setup." }, { question: "Are draw records immutable?", answer: "No. The app's SHA-256 chain and integrity check do not equal an immutable server-side audit log." }, { question: "Does Raffora process payments?", answer: "No. Payment processing is not part of the current app." }]} /></section><Callout title="Have a question about a specific event workflow?" body="Send the context and the data involved so we can answer against the current product." label="Contact Raffora" /></main>;
}

export function BlogIndexPage() {
  return <main className="public-page"><PageHero eyebrow="Insights" title="Working notes for event organisers." description="Guides on event operations, attendee journeys, fundraising, auctions, AGM planning and hybrid participation." primary="Explore products" primaryHref="/products/" secondary="Talk to our team" secondaryHref="/contact/" /><section className="public-section"><SectionHeading kicker="Editorial drafts" title="Six guides for the work behind an event." body="These articles are complete editorial drafts. Publication dates and author details have not been supplied, so neither is presented as approved." /><ArticleCards /></section><section className="public-section public-section-soft"><SectionHeading kicker="Topics" title="Choose a starting point." /><div className="topic-list">{["Event operations", "Ticketing & registration", "Fundraising", "Auctions", "AGMs", "Audience engagement"].map((topic) => <span key={topic}>{topic}</span>)}</div></section><Callout title="Looking for a product detail?" body="Review the current raffle app and the wider capabilities under development." label="Explore the platform" /></main>;
}

export function BlogArticlePage({ article }: { article: Article }) {
  const related = article.related.map(getArticle).filter((item): item is Article => Boolean(item));
  const relatedProducts = article.productSlugs.map(getProduct).filter((item): item is Product => Boolean(item));
  return <main className="public-page article-page"><div className="page-breadcrumb-wrap"><Breadcrumbs items={[{ label: "Insights", href: "/blog/" }, { label: article.title }]} /></div><article><header className="article-header"><span className="article-category">{article.category}</span><span className="draft-mark">Editorial draft · {article.readMinutes} min read</span><h1>{article.title}</h1><p className="article-standfirst">{article.standfirst}</p></header><div className="article-body">{article.sections.map((section) => <section key={section.heading}><h2>{section.heading}</h2>{section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}{section.bullets && <ul>{section.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>}</section>)}</div></article><section className="public-section article-related"><SectionHeading kicker="Related product areas" title="Where Raffora fits this topic." /><ProductCards items={relatedProducts} /></section><section className="public-section article-related"><SectionHeading kicker="Continue reading" title="Related guides." /><ArticleCards items={related} /></section><Callout title="Want to discuss an event workflow?" body="Bring the event format and the tasks your team needs to cover." /></main>;
}
