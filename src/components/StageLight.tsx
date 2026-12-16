"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Cursor as a faint pool of stage light: a soft, very light radial glow centred on the mouse.
 * No dot in the middle. The glow sits exactly on the pointer (no trailing), so clicking stays precise.
 * Only on devices with a real mouse; touch devices keep their normal behaviour.
 */
export function StageLight() {
  const lightRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    const update = () => setEnabled(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const root = document.documentElement;
    root.classList.add("has-stage-light");
    let raf = 0;
    let x = -1000, y = -1000;
    let visible = false;

    const render = () => {
      raf = 0;
      const el = lightRef.current;
      if (!el) return;
      el.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
      el.style.opacity = visible ? "1" : "0";
    };
    const schedule = () => { if (!raf) raf = requestAnimationFrame(render); };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      x = e.clientX; y = e.clientY; visible = true;
      schedule();
    };
    const onLeave = () => { visible = false; schedule(); };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    window.addEventListener("blur", onLeave);

    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("blur", onLeave);
      root.classList.remove("has-stage-light");
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden">
      <div
        ref={lightRef}
        className="absolute left-0 top-0 size-[420px] rounded-full opacity-0 mix-blend-screen will-change-transform"
        style={{
          background:
            "radial-gradient(circle, rgba(255,250,240,0.14) 0%, rgba(255,248,235,0.07) 25%, rgba(255,246,230,0.025) 50%, rgba(255,246,230,0) 70%)",
          transition: "opacity 300ms",
        }}
      />
    </div>
  );
}
