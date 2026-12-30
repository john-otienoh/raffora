"use client";

import { useEffect, useState } from "react";

// Copies text to the clipboard and reports the result in a live region.
export function CopyButton({ value, label }: { value: string; label: string }) {
  const [status, setStatus] = useState("");

  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      setStatus(`Copied ${value}`);
    } catch {
      setStatus("Copy is not available here. Select the text and copy it manually.");
    }
  }

  return (
    <span className="copy-button">
      <button type="button" className="button button--outline button--small" onClick={copy} aria-label={`${label}: ${value}`}>
        Copy
      </button>
      <span className="copy-button__status" role="status" aria-live="polite">
        {status}
      </span>
    </span>
  );
}

// Shares the current page using the device's share sheet when available, otherwise copies the link.
export function ShareButton({ title }: { title: string }) {
  const [status, setStatus] = useState("");
  const [canShare, setCanShare] = useState(false);

  useEffect(() => {
    setCanShare(typeof navigator !== "undefined" && typeof navigator.share === "function");
  }, []);

  async function share() {
    const url = window.location.href;
    try {
      if (canShare) {
        await navigator.share({ title, url });
        setStatus("Shared.");
      } else {
        await navigator.clipboard.writeText(url);
        setStatus("Link copied.");
      }
    } catch (error) {
      // Cancelling the share sheet is not an error worth reporting.
      if (error instanceof DOMException && error.name === "AbortError") return;
      setStatus("Could not share from this browser. Copy the address from the address bar.");
    }
  }

  return (
    <span className="share-button">
      <button type="button" className="button button--outline button--small" onClick={share}>
        {canShare ? "Share this article" : "Copy link to article"}
      </button>
      <span role="status" aria-live="polite" className="copy-button__status">
        {status}
      </span>
    </span>
  );
}

// Reading progress for long articles. It reflects how far the article has been read, not an estimate.
export function ReadingProgress({ targetId }: { targetId: string }) {
  useEffect(() => {
    const target = document.getElementById(targetId);
    const bar = document.querySelector<HTMLElement>(".reading-progress__bar");
    if (!target || !bar) return;

    function update() {
      if (!target || !bar) return;
      const start = target.offsetTop;
      const height = target.offsetHeight - window.innerHeight;
      const scrolled = window.scrollY - start;
      const ratio = height <= 0 ? 1 : Math.min(1, Math.max(0, scrolled / height));
      bar.style.transform = `scaleX(${ratio})`;
    }

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [targetId]);

  return (
    <div className="reading-progress" aria-hidden="true">
      <span className="reading-progress__bar" />
    </div>
  );
}
