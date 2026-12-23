"use client";

import { useEffect } from "react";

/** iPad height plus breathing room above and below, in design px. */
const FIT = 848 + 2 * 40;
/** Panel top in Figma, and how far the frame may lift so the header (Q at y 207) stays on screen. */
const PANEL_TOP = 299;
const MAX_LIFT = 195;
/** Scroll distance (wheel / trackpad delta, px) that sends one instrument up. */
const ICON_STEP = 32;
/** However fast the scroll, the instruments leave (or come back) one at a time, this far apart (ms). */
const ICON_BEAT = 75;

/**
 * The page itself never scrolls (the frame is fixed); only the red panel does.
 * - When the mouse wheel or trackpad is used over the frame outside the panel (the video, the Q,
 *   the tabs), the scroll is passed on to the panel, so scrolling works wherever the pointer is.
 * - Once the panel has been scrolled, html gets `q-scrolled` and the frame lifts by --lift: just
 *   enough for the iPad to fit inside the panel on this screen (at most MAX_LIFT design px).
 *   Scrolled back to the top, it returns to the Figma position.
 * - Scroll gate (desktop): while the panel is at the top, scrolling down first sends the
 *   instruments up one by one, left to right, following the scroll (one per ICON_STEP of scroll);
 *   only when the last one has gone does the panel itself scroll. At the top, scrolling up brings
 *   them back one by one, right to left.
 */
export function PanelWheel() {
  useEffect(() => {
    const root = document.documentElement;
    const visiblePanel = () =>
      Array.from(document.querySelectorAll<HTMLElement>(".q-panel-scroll")).find((el) => el.getClientRects().length);

    // the desktop line-up, left to right
    // the desktop line-up, column by column (left to right); a column is both rows of one instrument
    const cells = Array.from(document.querySelectorAll<HTMLElement>('main [data-reveal="icons"]')).filter(
      (el) => el.closest("main")?.classList.contains("md:block"),
    );
    const cols = new Map<string, HTMLElement[]>();
    cells.forEach((el) => {
      const k = el.dataset.col ?? String(cols.size);
      cols.set(k, [...(cols.get(k) ?? []), el]);
    });
    const icons = Array.from(cols.values()); // each entry: the cells of one column
    let want = 0; // how many instruments the scroll has sent up so far
    let shown = 0; // how many have actually gone (they follow `want` one per ICON_BEAT)
    let acc = 0; // scroll not yet turned into a step
    let beat = 0;
    const tick = () => {
      if (shown === want) {
        beat = 0;
        return;
      }
      shown += shown < want ? 1 : -1;
      root.classList.add("q-icons-gated");
      icons.forEach((col, i) => col.forEach((el) => el.classList.toggle("q-gone", i < shown)));
      beat = window.setTimeout(tick, ICON_BEAT);
    };
    const setGone = (n: number) => {
      want = Math.max(0, Math.min(icons.length, n));
      if (!beat) tick();
    };
    const pixels = (e: WheelEvent) => (e.deltaMode === 1 ? e.deltaY * 16 : e.deltaMode === 2 ? e.deltaY * window.innerHeight : e.deltaY);

    const onWheel = (e: WheelEvent) => {
      const panel = visiblePanel();
      if (!panel) return;
      const dy = pixels(e);
      // the gate: at the top of the panel the scroll moves the instruments first
      if (icons.length && window.innerWidth >= 768 && panel.scrollTop <= 0 && dy !== 0) {
        const goingDown = dy > 0;
        // hold the panel until every instrument has really gone (or, going up, come back)
        if ((goingDown && (want < icons.length || shown < icons.length)) || (!goingDown && (want > 0 || shown > 0))) {
          e.preventDefault();
          if (Math.sign(acc) !== Math.sign(dy)) acc = 0;
          acc += dy;
          const steps = Math.trunc(acc / ICON_STEP);
          if (steps) {
            acc -= steps * ICON_STEP;
            setGone(want + steps);
            if (want === icons.length || want === 0) acc = 0;
          }
          return;
        }
      }
      const target = e.target as Element | null;
      if (target?.closest(".q-panel-scroll")) return; // already scrolling the panel
      e.preventDefault();
      panel.scrollBy({ top: dy, left: 0, behavior: "instant" as ScrollBehavior });
    };

    const computeLift = () => {
      if (window.innerWidth < 768) {
        root.style.setProperty("--lift", "0px");
        return;
      }
      const u = Math.min(window.innerWidth / 1728, window.innerHeight / 1117); // same as --u in globals.css
      const need = PANEL_TOP * u - (window.innerHeight - FIT * u); // how much higher the panel must start
      const lift = Math.max(0, Math.min(MAX_LIFT * u, need));
      root.style.setProperty("--lift", `${Math.round(lift)}px`);
    };

    const panels = Array.from(document.querySelectorAll<HTMLElement>(".q-panel-scroll"));
    const onScroll = (e: Event) => {
      const top = (e.currentTarget as HTMLElement).scrollTop;
      root.classList.toggle("q-scrolled", top > 40);
      // moved some other way (a tab, the keyboard): the instruments are gone too
      if (top > 0 && want < icons.length && window.innerWidth >= 768) setGone(icons.length);
    };

    computeLift();
    window.addEventListener("resize", computeLift);
    window.addEventListener("wheel", onWheel, { passive: false });
    panels.forEach((p) => p.addEventListener("scroll", onScroll, { passive: true }));
    return () => {
      window.clearTimeout(beat);
      window.removeEventListener("resize", computeLift);
      window.removeEventListener("wheel", onWheel);
      panels.forEach((p) => p.removeEventListener("scroll", onScroll));
      root.classList.remove("q-scrolled", "q-icons-gated");
      icons.forEach((col) => col.forEach((el) => el.classList.remove("q-gone")));
    };
  }, []);
  return null;
}
