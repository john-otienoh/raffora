"use client";

import {
  Briefcase,
  CalendarCheck,
  ChevronDown,
  Gavel,
  HandCoins,
  Heart,
  Landmark,
  MessageSquare,
  Presentation,
  Ticket,
  Trophy,
  ArrowRight,
  type LucideIcon
} from "lucide-react";
import Link from "next/link";
import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import type { NavEntry } from "@/lib/navigation";

// Icon names come from lib/navigation.ts. Only the icons used in the menus are imported.
const ICONS: Record<string, LucideIcon> = {
  CalendarCheck,
  Ticket,
  HandCoins,
  Gavel,
  Trophy,
  MessageSquare,
  Landmark,
  Presentation,
  Briefcase,
  Heart
};

// A top-level item with a dropdown. Hover opens it on pointer devices; click, Enter and Space toggle it;
// ArrowDown moves focus into the panel; Escape or leaving the item closes it.
export function NavDropdown({
  label,
  items,
  footer,
  narrow = false
}: {
  label: string;
  items: NavEntry[];
  footer: { label: string; href: string };
  narrow?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeTimer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(closeTimer.current), []);

  useEffect(() => {
    if (!open) return;
    function onPointerDown(event: PointerEvent) {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    }
    function onKeyDown(event: globalThis.KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        triggerRef.current?.focus();
      }
    }
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const canHover = () => window.matchMedia("(hover: hover)").matches;

  function onPointerEnter() {
    if (!canHover()) return;
    window.clearTimeout(closeTimer.current);
    setOpen(true);
  }

  function onPointerLeave() {
    if (!canHover()) return;
    closeTimer.current = window.setTimeout(() => setOpen(false), 160);
  }

  function onTriggerKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setOpen(true);
      requestAnimationFrame(() => {
        document.getElementById(panelId)?.querySelector<HTMLAnchorElement>("a")?.focus();
      });
    }
  }

  return (
    <div
      ref={rootRef}
      className="nav-item"
      data-open={open}
      onPointerEnter={onPointerEnter}
      onPointerLeave={onPointerLeave}
      onBlur={(event) => {
        if (!rootRef.current?.contains(event.relatedTarget as Node | null)) setOpen(false);
      }}
    >
      <button
        ref={triggerRef}
        type="button"
        className="nav-trigger"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((value) => !value)}
        onKeyDown={onTriggerKeyDown}
      >
        {label}
        <ChevronDown aria-hidden="true" strokeWidth={1.75} />
      </button>

      <div id={panelId} className={`nav-panel${narrow ? " nav-panel--narrow" : ""}`} data-open={open}>
        {items.map((item) => {
          const Icon = ICONS[item.icon] ?? Presentation;
          return (
            <Link key={item.href} href={item.href} className="nav-panel__item" onClick={() => setOpen(false)}>
              <span className={`tile tile--${item.tone}`} aria-hidden="true">
                <Icon strokeWidth={1.75} />
              </span>
              <span>
                <span className="nav-panel__title">{item.title}</span>
                <span className="nav-panel__text">{item.text}</span>
              </span>
            </Link>
          );
        })}
        <div className="nav-panel__footer">
          <Link href={footer.href} onClick={() => setOpen(false)}>
            {footer.label} <ArrowRight aria-hidden="true" className="icon" strokeWidth={1.75} />
          </Link>
        </div>
      </div>
    </div>
  );
}
