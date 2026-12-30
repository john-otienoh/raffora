"use client";

import { ArrowRight, ChevronDown } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useState } from "react";
import { BrandLogo } from "@/components/brand-logo";
import { NavDropdown } from "@/components/nav-dropdown";
import { SiteSearch, type SearchEntry } from "@/components/site-search";
import { ThemeToggle } from "@/components/theme-toggle";
import type { NavEntry } from "@/lib/navigation";
import { primaryNav } from "@/lib/site";

export function SiteHeader({
  searchIndex,
  productMenu,
  solutionMenu
}: {
  searchIndex: SearchEntry[];
  productMenu: NavEntry[];
  solutionMenu: NavEntry[];
}) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const panelId = useId();

  // Close the mobile menu after navigation.
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // Escape closes the mobile menu.
  useEffect(() => {
    if (!open) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <header className="site-header">
      <div className="site-header__inner">
        <nav className="primary-nav" aria-label="Primary">
          <ul>
            <li>
              <NavDropdown
                label="Products"
                items={productMenu}
                footer={{ label: "Explore all products", href: "/products/" }}
              />
            </li>
            <li>
              <NavDropdown
                label="Solutions"
                items={solutionMenu}
                narrow
                footer={{ label: "View all solutions", href: "/solutions/" }}
              />
            </li>
            {primaryNav
              .filter((link) => link.label !== "Products" && link.label !== "Solutions")
              .map((link) => (
                <li key={link.href}>
                  <Link href={link.href} aria-current={pathname.startsWith(link.href) ? "page" : undefined}>
                    {link.label}
                  </Link>
                </li>
              ))}
          </ul>
        </nav>

        <Link href="/" className="brand-link" aria-label="Raffora home">
          <BrandLogo priority />
        </Link>

        <div className="header-actions">
          <SiteSearch index={searchIndex} />
          <ThemeToggle />
          <span className="header-cta-wrap">
            <Link href="/contact/" className="button button--primary header-cta">
              Talk to our team
            </Link>
          </span>
          <button
            type="button"
            className="menu-toggle"
            aria-expanded={open}
            aria-controls={panelId}
            onClick={() => setOpen((value) => !value)}
          >
            <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
            <span className="menu-toggle__icon" aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
          </button>
        </div>
      </div>

      <div id={panelId} className="mobile-nav" hidden={!open}>
        <nav aria-label="Mobile primary">
          <details>
            <summary>
              Products
              <ChevronDown aria-hidden="true" strokeWidth={1.75} />
            </summary>
            <div className="mobile-nav__links">
              {productMenu.map((item) => (
                <Link key={item.href} href={item.href}>
                  <span>
                    {item.title}
                    <small>{item.text}</small>
                  </span>
                </Link>
              ))}
              <Link href="/products/" className="text-link">
                Explore all products <ArrowRight aria-hidden="true" className="icon-arrow" strokeWidth={1.75} />
              </Link>
            </div>
          </details>

          <details>
            <summary>
              Solutions
              <ChevronDown aria-hidden="true" strokeWidth={1.75} />
            </summary>
            <div className="mobile-nav__links">
              {solutionMenu.map((item) => (
                <Link key={item.href} href={item.href}>
                  <span>
                    {item.title}
                    <small>{item.text}</small>
                  </span>
                </Link>
              ))}
              <Link href="/solutions/" className="text-link">
                View all solutions <ArrowRight aria-hidden="true" className="icon-arrow" strokeWidth={1.75} />
              </Link>
            </div>
          </details>

          {primaryNav
            .filter((link) => link.label !== "Products" && link.label !== "Solutions")
            .map((link) => (
              <Link key={link.href} href={link.href} className="mobile-nav__top">
                {link.label}
              </Link>
            ))}
          <Link href="/contact/" className="mobile-nav__top">
            Contact
          </Link>

          <Link href="/contact/" className="button button--primary mobile-nav__cta">
            Talk to our team
          </Link>
        </nav>
      </div>
    </header>
  );
}

