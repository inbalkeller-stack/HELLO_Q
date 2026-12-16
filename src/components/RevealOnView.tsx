"use client";

import { useEffect } from "react";

/**
 * Plays each group of animations when it comes on screen, and in reverse when it leaves.
 * Mark elements with data-reveal="<group>". While any element of a group is in view, all of
 * the group's elements get `q-in` (appear). When the whole group has left, `q-in` is removed
 * (they leave), and `q-up` records whether it left through the top, so it leaves upward and
 * next time comes back down from above ("upside down"); leaving through the bottom, it sinks
 * back into the ground. See globals.css. Starts once the page (images, fonts) has loaded,
 * so nothing plays before it can be seen. Elements inside the red panel (data-reveal-root)
 * are measured against the panel, which is what scrolls.
 */
export function RevealOnView() {
  useEffect(() => {
    let cancelled = false;

    const observers: IntersectionObserver[] = [];

    const start = () => {
      if (cancelled || observers.length) return;
      const els = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]")).filter((el) => el.getClientRects().length);
      const visible = new Map<string, Set<Element>>();
      const onEntries = (entries: IntersectionObserverEntry[]) => {
        const changed = new Map<string, IntersectionObserverEntry>();
        for (const e of entries) {
          const g = (e.target as HTMLElement).dataset.reveal!;
          const set = visible.get(g) ?? new Set<Element>();
          visible.set(g, set);
          if (e.isIntersecting) set.add(e.target);
          else set.delete(e.target);
          changed.set(g, e);
        }
        for (const [g, e] of changed) {
          const members = document.querySelectorAll<HTMLElement>(`[data-reveal="${g}"]`);
          if (visible.get(g)!.size > 0) {
            members.forEach((m) => m.classList.add("q-in"));
          } else {
            const leftThroughTop = e.boundingClientRect.bottom <= (e.rootBounds?.top ?? 0) + 1;
            members.forEach((m) => {
              m.classList.toggle("q-up", leftThroughTop);
              m.classList.remove("q-in");
            });
          }
        }
      };
      // Elements inside the scrolling red panel are watched against the panel; the fixed
      // header (Q mark, "Que, play perfect.") is always on screen, so it simply appears.
      const byRoot = new Map<Element | null, HTMLElement[]>();
      for (const el of els) {
        const root = el.closest("[data-reveal-root]");
        byRoot.set(root, [...(byRoot.get(root) ?? []), el]);
      }
      for (const [root, list] of byRoot) {
        if (!root) {
          list.forEach((el) => el.classList.add("q-in"));
          continue;
        }
        const io = new IntersectionObserver(onEntries, { root, rootMargin: "0px 0px -10% 0px", threshold: 0 });
        list.forEach((el) => io.observe(el));
        observers.push(io);
      }
    };

    const whenLoaded = () => document.fonts.ready.then(start);
    if (document.readyState === "complete") whenLoaded();
    else window.addEventListener("load", whenLoaded, { once: true });
    const fallback = window.setTimeout(start, 3500);

    return () => {
      cancelled = true;
      window.clearTimeout(fallback);
      window.removeEventListener("load", whenLoaded);
      observers.forEach((o) => o.disconnect());
    };
  }, []);
  return null;
}
