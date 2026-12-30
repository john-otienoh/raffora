"use client";

import Link from "next/link";
import { useId, useMemo, useRef, useState } from "react";

export type SearchEntry = { title: string; href: string; kind: string; text: string };

function SearchIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" focusable="false">
      <circle cx="11" cy="11" r="6.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <path d="m16 16 4.5 4.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

// Searches the static site index (pages, products, solutions and articles). It does not query a server.
export function SiteSearch({ index }: { index: SearchEntry[] }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const inputId = useId();
  const titleId = useId();
  const [query, setQuery] = useState("");

  const results = useMemo(() => {
    const terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
    if (query.trim().length < 2) return [];
    return index
      .filter((entry) => {
        const haystack = `${entry.title} ${entry.kind} ${entry.text}`.toLowerCase();
        return terms.every((term) => haystack.includes(term));
      })
      .slice(0, 8);
  }, [query, index]);

  function open() {
    setQuery("");
    dialogRef.current?.showModal();
    inputRef.current?.focus();
  }

  function close() {
    dialogRef.current?.close();
  }

  let status = "Type at least two characters to search.";
  if (query.trim().length >= 2) {
    status = results.length === 0 ? "No pages match that search." : `${results.length} ${results.length === 1 ? "result" : "results"}`;
  }

  return (
    <>
      <button type="button" className="icon-button search-button" onClick={open} aria-haspopup="dialog" aria-label="Search the site">
        <SearchIcon />
        <span className="icon-button__label">Search</span>
      </button>

      <dialog
        ref={dialogRef}
        className="search-dialog"
        aria-labelledby={titleId}
        onClick={(event) => {
          // A click on the backdrop (the dialog element itself) closes it.
          if (event.target === dialogRef.current) close();
        }}
      >
        <div className="search-dialog__inner">
          <div className="search-dialog__head">
            <h2 id={titleId}>Search Raffora</h2>
            <button type="button" className="button button--outline button--small" onClick={close}>
              Close
            </button>
          </div>
          <label htmlFor={inputId} className="search-dialog__label">
            Pages, products, solutions and insights
          </label>
          <input
            id={inputId}
            ref={inputRef}
            type="search"
            className="search-dialog__input"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            onKeyDown={(event) => {
              // The first Escape clears a non-empty query; with an empty query, Escape closes the dialog as usual.
              if (event.key === "Escape" && query.length > 0) {
                event.preventDefault();
                setQuery("");
              }
            }}
            autoComplete="off"
            placeholder="For example: raffle, AGM, auction"
            aria-describedby={`${inputId}-status`}
          />
          <p id={`${inputId}-status`} className="search-dialog__status" aria-live="polite">
            {status}
          </p>
          <ul className="search-dialog__results">
            {results.map((entry) => (
              <li key={entry.href}>
                <Link href={entry.href} onClick={close}>
                  <span className="search-dialog__kind">{entry.kind}</span>
                  <span>{entry.title}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </dialog>
    </>
  );
}
