"use client";

import { useEffect } from "react";

/** iPad height plus breathing room above and below, in design px. */
const FIT = 702 + 2 * 40;
/** Panel top in Figma, and how far the frame may lift so the header (Q at y 207) stays on screen. */
const PANEL_TOP = 299;
const MAX_LIFT = 195;

/**
 * The page itself never scrolls (the frame is fixed); only the red panel does.
 * - When the mouse wheel or trackpad is used over the frame outside the panel (the video, the Q,
 *   the tabs), the scroll is passed on to the panel, so scrolling works wherever the pointer is.
 * - Once the panel has been scrolled, html gets `q-scrolled` and the frame lifts by --lift: just
 *   enough for the iPad to fit inside the panel on this screen (at most MAX_LIFT design px).
 *   Scrolled back to the top, it returns to the Figma position.
 */
export function PanelWheel() {
  useEffect(() => {
    const root = document.documentElement;
    const visiblePanel = () =>
      Array.from(document.querySelectorAll<HTMLElement>(".q-panel-scroll")).find((el) => el.getClientRects().length);

    const onWheel = (e: WheelEvent) => {
      const target = e.target as Element | null;
      if (target?.closest(".q-panel-scroll")) return; // already scrolling the panel
      const panel = visiblePanel();
      if (!panel) return;
      e.preventDefault();
      panel.scrollBy({ top: e.deltaY, left: 0, behavior: "instant" as ScrollBehavior });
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
      root.classList.toggle("q-scrolled", (e.currentTarget as HTMLElement).scrollTop > 40);
    };

    computeLift();
    window.addEventListener("resize", computeLift);
    window.addEventListener("wheel", onWheel, { passive: false });
    panels.forEach((p) => p.addEventListener("scroll", onScroll, { passive: true }));
    return () => {
      window.removeEventListener("resize", computeLift);
      window.removeEventListener("wheel", onWheel);
      panels.forEach((p) => p.removeEventListener("scroll", onScroll));
      root.classList.remove("q-scrolled");
    };
  }, []);
  return null;
}
