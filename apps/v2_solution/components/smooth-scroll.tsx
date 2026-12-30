"use client";

import Lenis from "lenis";
import { useEffect } from "react";

// Smooth wheel and anchor scrolling, as on the reference site. Off when the reader asks for reduced motion.
export function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({ duration: 1.2, autoRaf: true, anchors: true });
    document.documentElement.dataset.smooth = "on";

    const onScrollTop = () => lenis.scrollTo(0, { duration: 1.2 });
    window.addEventListener("raffora:scroll-top", onScrollTop);

    return () => {
      window.removeEventListener("raffora:scroll-top", onScrollTop);
      lenis.destroy();
      delete document.documentElement.dataset.smooth;
    };
  }, []);

  return null;
}
