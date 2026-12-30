"use client";

import { ArrowRight, Briefcase, Heart, Landmark, Presentation, type LucideIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useId, useRef, useState, type KeyboardEvent } from "react";
import type { Tone } from "@/lib/navigation";

const ICONS: Record<string, LucideIcon> = { Landmark, Presentation, Briefcase, Heart };

export type UseCase = {
  id: string;
  title: string;
  text: string;
  points: string[];
  icon: string;
  tone: Tone;
  href: string;
  linkLabel: string;
  image: { src: string; width: number; height: number; alt: string; caption: string };
};

// A vertical tab list on the left and a photo on the right that stays in view while the list is read.
// Arrow keys, Home and End move between tabs, as the WAI-ARIA tabs pattern expects.
export function UseCaseTabs({ cases }: { cases: UseCase[] }) {
  const [selected, setSelected] = useState(0);
  const baseId = useId();
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  function focusTab(index: number) {
    const next = (index + cases.length) % cases.length;
    setSelected(next);
    tabRefs.current[next]?.focus();
  }

  function onKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    if (event.key === "ArrowDown" || event.key === "ArrowRight") {
      event.preventDefault();
      focusTab(index + 1);
    } else if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
      event.preventDefault();
      focusTab(index - 1);
    } else if (event.key === "Home") {
      event.preventDefault();
      focusTab(0);
    } else if (event.key === "End") {
      event.preventDefault();
      focusTab(cases.length - 1);
    }
  }

  const active = cases[selected];

  return (
    <div className="split use-case">
      <div className="use-case__content">
        <div className="tabs" role="tablist" aria-label="Event formats">
          {cases.map((item, index) => {
            const Icon = ICONS[item.icon] ?? Presentation;
            const isSelected = index === selected;
            return (
              <button
                key={item.id}
                ref={(node) => {
                  tabRefs.current[index] = node;
                }}
                id={`${baseId}-tab-${item.id}`}
                type="button"
                role="tab"
                className="tab"
                aria-selected={isSelected}
                aria-controls={`${baseId}-panel-${item.id}`}
                tabIndex={isSelected ? 0 : -1}
                onClick={() => setSelected(index)}
                onKeyDown={(event) => onKeyDown(event, index)}
              >
                <span className={`tile tile--${item.tone}`} aria-hidden="true">
                  <Icon strokeWidth={1.75} />
                </span>
                <span className="tab__title">{item.title}</span>
                <ArrowRight aria-hidden="true" className="tab__arrow" strokeWidth={1.75} />
              </button>
            );
          })}
        </div>

        {cases.map((item) => (
          <div
            key={item.id}
            id={`${baseId}-panel-${item.id}`}
            role="tabpanel"
            aria-labelledby={`${baseId}-tab-${item.id}`}
            className="tab-panel"
            hidden={item.id !== active.id}
          >
            <p className="lead">{item.text}</p>
            <ul className="checklist">
              {item.points.map((point) => (
                <li key={point}>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
            <Link href={item.href} className="text-link">
              {item.linkLabel} <ArrowRight aria-hidden="true" className="icon-arrow" strokeWidth={1.75} />
            </Link>
          </div>
        ))}
      </div>

      <div className="sticky-media">
        {cases.map((item) => (
          <figure key={item.id} hidden={item.id !== active.id}>
            <Image
              src={item.image.src}
              width={item.image.width}
              height={item.image.height}
              alt={item.image.alt}
              sizes="(max-width: 1023px) 100vw, 46vw"
            />
            <figcaption>{item.image.caption}</figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}
