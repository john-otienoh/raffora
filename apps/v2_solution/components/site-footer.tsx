import { Mail, Phone } from "lucide-react";
import Link from "next/link";
import { BrandLogo } from "@/components/brand-logo";
import { SocialIcon, type SocialNetwork } from "@/components/social-icons";
import { products } from "@/lib/products";
import { productPath, solutionPath } from "@/lib/routes";
import { solutions } from "@/lib/solutions";
import { contact, socials } from "@/lib/site";

const networkKeys: Record<string, SocialNetwork> = {
  Instagram: "instagram",
  Facebook: "facebook",
  X: "x",
  LinkedIn: "linkedin",
  TikTok: "tiktok",
  YouTube: "youtube"
};

const companyLinks = [
  { label: "About", href: "/about/" },
  { label: "Pricing", href: "/pricing/" },
  { label: "Insights", href: "/blog/" },
  { label: "Security", href: "/security/" },
  { label: "Contact", href: "/contact/" }
];

const legalLinks = [
  { label: "Privacy", href: "/privacy/" },
  { label: "Terms", href: "/terms/" },
  { label: "Cookies", href: "/cookies/" },
  { label: "Image credits", href: "/credits/" }
];

// A compact footer: brand and contact, three link groups, then one row with the copyright and social icons.
export function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="site-footer" aria-labelledby="footer-heading">
      <h2 id="footer-heading" className="sr-only">
        Site footer
      </h2>
      <div className="container">
        <div className="site-footer__inner">
          <div className="site-footer__brand">
            <div className="site-footer__logo">
              <BrandLogo />
            </div>
            <p className="site-footer__kicker">People. Moments. Possibilities.</p>
            <p className="site-footer__contact">
              <a href={`tel:${contact.phoneHref}`}>
                <Phone aria-hidden="true" className="icon" strokeWidth={1.75} />
                {contact.phoneDisplay}
              </a>
              <a href={`mailto:${contact.email}`}>
                <Mail aria-hidden="true" className="icon" strokeWidth={1.75} />
                {contact.email}
              </a>
            </p>
          </div>

          <nav className="site-footer__group" aria-label="Products">
            <h3>Products</h3>
            <ul>
              {products.map((product) => (
                <li key={product.slug}>
                  <Link href={productPath(product.slug)}>{product.title}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav className="site-footer__group" aria-label="Solutions">
            <h3>Solutions</h3>
            <ul>
              {solutions.map((solution) => (
                <li key={solution.slug}>
                  <Link href={solutionPath(solution.slug)}>{solution.title}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav className="site-footer__group" aria-label="Company">
            <h3>Company</h3>
            <ul>
              {companyLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="site-footer__bottom">
          <div className="site-footer__legal">
            <p>© {year} Raffora. All rights reserved.</p>
            <nav aria-label="Legal" className="site-footer__legal-links">
              <ul>
                {legalLinks.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href}>{link.label}</Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <ul className="site-footer__social" aria-label="Raffora on social media">
            {socials.map((social) => (
              <li key={social.label}>
                <a
                  className="social-link"
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={`${social.label}: ${social.handle}`}
                >
                  <SocialIcon network={networkKeys[social.label]} />
                  <span className="sr-only">{social.label} (opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <p className="site-footer__note">
          Raffles and prize draws: organisers are responsible for making sure each activity complies with applicable laws, permits, event
          rules and eligibility requirements.
        </p>
      </div>
    </footer>
  );
}
