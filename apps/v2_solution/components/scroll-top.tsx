"use client";

import { ArrowUp } from "lucide-react";
import { useEffect, useRef } from "react";

// Round icon button. The ring shows how far down the page the reader is. Smooth scrolling is delegated to Lenis when it is
// running (see smooth-scroll.tsx); otherwise the browser scrolls, instantly under reduced motion.
export function ScrollTop() {
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!buttonRef.current) return;
    let frame = 0;

    function update() {
      frame = 0;
      const button = buttonRef.current;
      if (!button) return;
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;
      button.style.setProperty("--progress", ratio.toFixed(4));
      button.dataset.visible = String(window.scrollY > 640);
    }

    function onScroll() {
      if (!frame) frame = requestAnimationFrame(update);
    }

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  function scrollToTop() {
    if (document.documentElement.dataset.smooth === "on") {
      window.dispatchEvent(new Event("raffora:scroll-top"));
    } else {
      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
    }
    document.getElementById("main-content")?.focus({ preventScroll: true });
  }

  return (
    <button ref={buttonRef} type="button" className="scroll-top" data-visible="false" aria-label="Back to top" onClick={scrollToTop}>
      <svg className="scroll-top__ring" viewBox="0 0 48 48" aria-hidden="true" focusable="false">
        <circle className="track" cx="24" cy="24" r="20" />
        <circle className="progress" cx="24" cy="24" r="20" />
      </svg>
      <ArrowUp className="scroll-top__icon" aria-hidden="true" focusable="false" />
    </button>
  );
}
