"use client";

import { useEffect, useRef, useState, type FocusEvent, type KeyboardEvent as ReactKeyboardEvent, type MouseEvent, type PointerEvent as ReactPointerEvent } from "react";
import { BrandLogo } from "@/components/brand-logo";

type Theme = "light" | "dark";
type MenuLink = { label: string; description: string; href: string; state?: "Available" | "Planned" };

const products: MenuLink[] = [
  { label: "Event management", description: "Set up an event raffle and manage its draw workflow.", href: "/products/event-management/", state: "Available" },
  { label: "Ticketing & registration", description: "Planned registration, ticket and check-in workflows.", href: "/products/ticketing-registration/", state: "Planned" },
  { label: "Fundraising", description: "Planned event-linked fundraising records and campaigns.", href: "/products/fundraising/", state: "Planned" },
  { label: "Auctions", description: "Planned lot, bidding and winner workflows.", href: "/products/auctions/", state: "Planned" },
  { label: "Raffles & prize draws", description: "Prepare participants and prizes, then run live draws.", href: "/products/raffles-prize-draws/", state: "Available" },
  { label: "Audience engagement", description: "Planned interaction tools beyond the raffle display.", href: "/products/audience-engagement/", state: "Planned" }
];

const solutions: MenuLink[] = [
  { label: "Annual general meetings", description: "Prepare attendee records and event activities around an AGM.", href: "/solutions/annual-general-meetings/" },
  { label: "Conferences & events", description: "Plan the live prize draw around the event programme.", href: "/solutions/conferences-events/" },
  { label: "Corporate events", description: "Set up a branded staff or client prize draw.", href: "/solutions/corporate-events/" },
  { label: "Fundraising events", description: "Run the raffle with clear prize and winner records.", href: "/solutions/fundraising-events/" }
];

const resources: MenuLink[] = [
  { label: "Insights", description: "Guides for event organisers.", href: "/blog/" },
  { label: "Trust & security", description: "Current draw records and planned platform controls.", href: "/security/" },
  { label: "About Raffora", description: "The current product and its wider direction.", href: "/about/" }
];

const dropdownGroups = [
  { id: "products", label: "Products", links: products, className: "mega-products" },
  { id: "solutions", label: "Solutions", links: solutions, className: "mega-solutions" },
  { id: "resources", label: "Resources", links: resources, className: "mega-resources" }
];

function ArrowIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" className="button-arrow">
      <path d="M3.5 10h12m-5-5 5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function MenuChevron({ open }: { open: boolean }) {
  return <svg aria-hidden="true" viewBox="0 0 16 16" className={`menu-chevron${open ? " menu-chevron-open" : ""}`}><path d="m3.5 6 4.5 4 4.5-4" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}

function MenuIcon({ open }: { open: boolean }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="menu-icon">
      {open ? <path d="m6 6 12 12M18 6 6 18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /> : <path d="M4 7h16M4 12h16M4 17h16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />}
    </svg>
  );
}

function ThemeIcon({ theme }: { theme: Theme }) {
  return theme === "dark" ? (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="theme-icon"><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="1.7" /><path d="M12 2.8v2m0 14.4v2M21.2 12h-2M4.8 12h-2m15.7-6.5-1.4 1.4M7.3 16.7l-1.4 1.4m12.6 0-1.4-1.4M7.3 7.3 5.9 5.9" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" /></svg>
  ) : (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="theme-icon"><path d="M20.2 15.1A8.5 8.5 0 0 1 8.9 3.8 8.7 8.7 0 1 0 20.2 15Z" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" /></svg>
  );
}

function DesktopDropdown({
  group,
  isOpen,
  onOpen,
  onToggle,
  onClose
}: {
  group: (typeof dropdownGroups)[number];
  isOpen: boolean;
  onOpen: () => void;
  onToggle: () => void;
  onClose: () => void;
}) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const mouseHoverRef = useRef(false);

  const handleMouseLeave = () => {
    if (!wrapRef.current?.contains(document.activeElement)) onClose();
  };

  const handleBlur = (event: FocusEvent<HTMLDivElement>) => {
    const nextTarget = event.relatedTarget;
    if (!(nextTarget instanceof Node) || !event.currentTarget.contains(nextTarget)) onClose();
  };

  const handleKeyDown = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    if (event.key === "Escape" && isOpen) {
      event.preventDefault();
      event.stopPropagation();
      onClose();
      triggerRef.current?.focus();
    }
  };

  const handleTriggerClick = (event: MouseEvent<HTMLButtonElement>) => {
    // A pointer entering the trigger has already opened the panel. Keep that
    // panel open on the following mouse click. Touch and keyboard activation
    // use the button as a toggle.
    if (event.detail === 0 || !mouseHoverRef.current) onToggle();
    else if (!isOpen) onOpen();
  };

  const handlePointerEnter = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "mouse") {
      mouseHoverRef.current = true;
      onOpen();
    }
  };

  const handlePointerLeave = () => {
    mouseHoverRef.current = false;
    handleMouseLeave();
  };

  return (
    <div
      className={`nav-dropdown-wrap ${group.className}`}
      ref={wrapRef}
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
      onBlur={handleBlur}
      onKeyDown={handleKeyDown}
    >
      <button ref={triggerRef} className="nav-link nav-dropdown-trigger" type="button" aria-expanded={isOpen} aria-controls={`mega-${group.id}`} onClick={handleTriggerClick}>
        {group.label}<MenuChevron open={isOpen} />
      </button>
      <div className={`mega-menu${isOpen ? " mega-menu-open" : ""}`} id={`mega-${group.id}`} aria-hidden={!isOpen}>
        <div className="mega-menu-heading">
          <div><span>EXPLORE RAFFORA</span><h2>{group.label}</h2></div>
          {group.id === "products" && <a href="/products/" tabIndex={isOpen ? 0 : -1} onClick={onClose}>View all products <ArrowIcon /></a>}
          {group.id === "solutions" && <a href="/solutions/" tabIndex={isOpen ? 0 : -1} onClick={onClose}>View all solutions <ArrowIcon /></a>}
          {group.id === "resources" && <a href="/blog/" tabIndex={isOpen ? 0 : -1} onClick={onClose}>Browse insights <ArrowIcon /></a>}
        </div>
        <div className="mega-menu-grid">
          {group.links.map((link, index) => (
            <a className="mega-menu-link" href={link.href} key={link.label} tabIndex={isOpen ? 0 : -1} onClick={onClose}>
              <span className="mega-link-mark" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
              <span className="mega-link-copy"><strong>{link.label}</strong><small>{link.description}</small></span>
              {link.state && <span className={`mega-link-state${link.state === "Planned" ? " state-planned" : ""}`}>{link.state}</span>}
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [theme, setTheme] = useState<Theme>("light");
  const headerRef = useRef<HTMLElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const savedTheme = window.localStorage.getItem("raffora-theme");
    const systemTheme = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    const initialTheme: Theme = savedTheme === "dark" || savedTheme === "light" ? savedTheme : systemTheme;
    setTheme(initialTheme);
    document.documentElement.dataset.theme = initialTheme;
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    menuRef.current?.querySelector<HTMLElement>("a, summary")?.focus();
    const handlePointerDown = (event: PointerEvent) => {
      if (event.target instanceof Node && !headerRef.current?.contains(event.target)) {
        setMenuOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    document.addEventListener("pointerdown", handlePointerDown);
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [menuOpen]);

  useEffect(() => {
    if (!openDropdown) return;
    const handlePointerDown = (event: PointerEvent) => {
      if (!(event.target instanceof Node)) return;
      const openPanel = headerRef.current?.querySelector<HTMLElement>(`#mega-${openDropdown}`);
      const openWrap = openPanel?.parentElement;
      if (!openWrap?.contains(event.target)) setOpenDropdown(null);
    };
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpenDropdown(null);
    };
    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [openDropdown]);

  const toggleTheme = () => {
    const nextTheme: Theme = theme === "dark" ? "light" : "dark";
    setTheme(nextTheme);
    document.documentElement.dataset.theme = nextTheme;
    window.localStorage.setItem("raffora-theme", nextTheme);
  };
  const closeMenu = () => setMenuOpen(false);
  const themeLabel = theme === "dark" ? "Switch to light theme" : "Switch to dark theme";

  return (
    <header className="site-header" ref={headerRef}>
      <div className="header-inner">
        <BrandLogo />

        <nav className="desktop-nav" aria-label="Main navigation">
          {dropdownGroups.slice(0, 2).map((group) => (
            <DesktopDropdown key={group.id} group={group} isOpen={openDropdown === group.id} onOpen={() => setOpenDropdown(group.id)} onToggle={() => setOpenDropdown((current) => current === group.id ? null : group.id)} onClose={() => setOpenDropdown((current) => current === group.id ? null : current)} />
          ))}
          <a className="nav-link" href="/pricing/">Pricing</a>
          <a className="nav-link" href="/about/">About</a>
          <DesktopDropdown group={dropdownGroups[2]} isOpen={openDropdown === "resources"} onOpen={() => setOpenDropdown("resources")} onToggle={() => setOpenDropdown((current) => current === "resources" ? null : "resources")} onClose={() => setOpenDropdown((current) => current === "resources" ? null : current)} />
        </nav>

        <div className="desktop-actions">
          <button className="theme-toggle" type="button" onClick={toggleTheme} aria-label={themeLabel} aria-pressed={theme === "dark"}><ThemeIcon theme={theme} /></button>
          <a className="button button-primary header-cta" href="/contact/">Talk to our team <ArrowIcon /></a>
        </div>

        <div className="mobile-controls">
          <a className="button button-primary mobile-cta" href="/contact/">Talk to us <ArrowIcon /></a>
          <button ref={menuButtonRef} className="menu-toggle" type="button" aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"} aria-expanded={menuOpen} aria-controls="mobile-navigation" onClick={() => setMenuOpen((current) => !current)}><MenuIcon open={menuOpen} /></button>
        </div>
      </div>

      {menuOpen && (
        <div className="mobile-menu" id="mobile-navigation" ref={menuRef}>
          <details className="mobile-nav-group"><summary>Products <MenuChevron open={false} /></summary><div>{products.map((item) => <a className="mobile-nav-link" href={item.href} key={item.label} onClick={closeMenu}>{item.label}<small>{item.state}</small></a>)}</div></details>
          <details className="mobile-nav-group"><summary>Solutions <MenuChevron open={false} /></summary><div>{solutions.map((item) => <a className="mobile-nav-link" href={item.href} key={item.label} onClick={closeMenu}>{item.label}</a>)}</div></details>
          <a className="mobile-nav-link" href="/pricing/" onClick={closeMenu}>Pricing</a>
          <a className="mobile-nav-link" href="/about/" onClick={closeMenu}>About</a>
          <details className="mobile-nav-group"><summary>Resources <MenuChevron open={false} /></summary><div>{resources.map((item) => <a className="mobile-nav-link" href={item.href} key={item.label} onClick={closeMenu}>{item.label}</a>)}</div></details>
          <button className="mobile-theme-toggle" type="button" onClick={toggleTheme} aria-pressed={theme === "dark"}><ThemeIcon theme={theme} /><span>{themeLabel}</span></button>
        </div>
      )}
    </header>
  );
}
