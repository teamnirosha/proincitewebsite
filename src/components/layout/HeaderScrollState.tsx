"use client";

import { useEffect } from "react";

/**
 * Header scroll state: sets data-scrolled (hairline + shadow) and drives the
 * page scroll-progress rule via a transform (no layout work). rAF-throttled.
 */
export function HeaderScrollState() {
  useEffect(() => {
    const header = document.getElementById("site-header");
    const bar = document.getElementById("header-progress");
    if (!header) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const y = window.scrollY;
      header.dataset.scrolled = String(y > 24);
      if (bar) {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        bar.style.transform = `scaleX(${max > 0 ? Math.min(1, y / max) : 0})`;
      }
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);
  return null;
}
