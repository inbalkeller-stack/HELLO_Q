"use client";

import { useEffect } from "react";

/**
 * Starts each group of opening animations only when it scrolls into view.
 * Mark elements with data-reveal="<group>"; when any element of a group enters the viewport
 * (past the bottom 15%), every element of that group gets the class `q-in` and its
 * animations run (see globals.css). Groups already on screen at load start right away.
 */
export function RevealOnView() {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("q-in"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const group = (entry.target as HTMLElement).dataset.reveal;
          document.querySelectorAll<HTMLElement>(`[data-reveal="${group}"]`).forEach((el) => {
            el.classList.add("q-in");
            io.unobserve(el);
          });
        }
      },
      { rootMargin: "0px 0px -15% 0px", threshold: 0 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return null;
}
