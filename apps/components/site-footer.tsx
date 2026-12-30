import { BrandLogo } from "@/components/brand-logo";

const footerGroups = [
  {
    title: "Platform",
    links: [
      { label: "Products", href: "/products/" },
      { label: "Raffles & prize draws", href: "/products/raffles-prize-draws/" },
      { label: "Event management", href: "/products/event-management/" },
      { label: "Pricing", href: "/pricing/" }
    ]
  },
  {
    title: "For events",
    links: [
      { label: "Annual general meetings", href: "/solutions/annual-general-meetings/" },
      { label: "Conferences & events", href: "/solutions/conferences-events/" },
      { label: "Corporate events", href: "/solutions/corporate-events/" },
      { label: "Fundraising events", href: "/solutions/fundraising-events/" }
    ]
  },
  {
    title: "Explore",
    links: [
      { label: "Insights", href: "/blog/" },
      { label: "Trust & security", href: "/security/" },
      { label: "About", href: "/about/" },
      { label: "Contact", href: "/contact/" }
    ]
  }
];

export function SiteFooter() {
  return (
    <footer className="site-footer" id="footer" aria-labelledby="footer-title">
      <div className="footer-inner">
        <div className="footer-brand-column">
          <p className="footer-kicker">People. Moments. Possibilities.</p>
          <h2 className="footer-signup-heading" id="footer-title">Event operations and live prize draws.</h2>
          <p className="footer-signup-copy">Prepare participants and prizes, present the draw, then review its records.</p>
          <BrandLogo />
          <div className="footer-social" aria-label="Social links coming soon">
            <span className="social-placeholder" aria-hidden="true"><i /></span>
            <span className="social-placeholder" aria-hidden="true"><i /></span>
            <span className="social-placeholder" aria-hidden="true"><i /></span>
            <span className="social-placeholder-label">Social links coming soon</span>
          </div>
        </div>

        {footerGroups.map((group) => (
          <nav className="footer-link-group" aria-label={`${group.title} links`} key={group.title}>
            <h3>{group.title}</h3>
            <ul>
              {group.links.map((link) => (
                <li key={link.label}><a href={link.href}>{link.label}</a></li>
              ))}
            </ul>
          </nav>
        ))}
      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} Raffora. People. Moments. Possibilities.</p>
        <nav className="footer-legal" aria-label="Footer navigation">
          <a href="/">Home</a>
          <a href="/pricing/">Pricing</a>
          <a href="/security/">Security</a>
        </nav>
      </div>
    </footer>
  );
}
