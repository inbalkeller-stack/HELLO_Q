"use client";

import { useEffect } from "react";

/**
 * The page itself never scrolls (the frame is fixed); only the red panel does. When the mouse
 * wheel or trackpad is used over the frame outside the panel (the video, the Q, the tabs),
 * this passes the scroll on to the panel, so scrolling works wherever the pointer is.
 */
export function PanelWheel() {
  useEffect(() => {
    const onWheel = (e: WheelEvent) => {
      const target = e.target as Element | null;
      if (target?.closest(".q-panel-scroll")) return; // already scrolling the panel
      const panel = Array.from(document.querySelectorAll<HTMLElement>(".q-panel-scroll")).find((el) => el.getClientRects().length);
      if (!panel) return;
      e.preventDefault();
      panel.scrollBy({ top: e.deltaY, left: 0, behavior: "instant" as ScrollBehavior });
    };
    window.addEventListener("wheel", onWheel, { passive: false });
    return () => window.removeEventListener("wheel", onWheel);
  }, []);
  return null;
}
