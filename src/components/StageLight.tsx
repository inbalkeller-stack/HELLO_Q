"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Cursor as a point of light — a stage spotlight that follows the mouse.
 * A bright core marks the exact pointer position; a wide, soft beam trails it slightly.
 * Only on devices with a real mouse; touch devices keep their normal behaviour.
 */
export function StageLight() {
  const coreRef = useRef<HTMLDivElement>(null);
  const beamRef = useRef<HTMLDivElement>(null);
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

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let x = -1000, y = -1000; // pointer
    let bx = x, by = y; // beam (eased)
    let visible = false;
    let active = false; // over a link / button
    let raf = 0;

    const render = () => {
      const ease = reduceMotion ? 1 : 0.16;
      bx += (x - bx) * ease;
      by += (y - by) * ease;
      const core = coreRef.current, beam = beamRef.current;
      if (core && beam) {
        core.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%) scale(${active ? 1.8 : 1})`;
        beam.style.transform = `translate3d(${bx}px, ${by}px, 0) translate(-50%, -50%) scale(${active ? 1.25 : 1})`;
        core.style.opacity = beam.style.opacity = visible ? "1" : "0";
      }
      raf = requestAnimationFrame(render);
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      if (!visible) { bx = e.clientX; by = e.clientY; }
      x = e.clientX; y = e.clientY; visible = true;
      active = !!(e.target as Element | null)?.closest?.("a, button, [role=button]");
    };
    const onLeave = () => { visible = false; };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    window.addEventListener("blur", onLeave);
    raf = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("blur", onLeave);
      root.classList.remove("has-stage-light");
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden">
      {/* soft beam: warm-white light pooling around the pointer */}
      <div
        ref={beamRef}
        className="absolute left-0 top-0 size-[460px] rounded-full opacity-0 mix-blend-screen transition-opacity duration-300 will-change-transform"
        style={{
          background:
            "radial-gradient(circle, rgba(255,248,230,0.30) 0%, rgba(255,244,220,0.16) 22%, rgba(255,240,210,0.06) 45%, rgba(255,240,210,0) 70%)",
          transition: "opacity 300ms, scale 300ms",
        }}
      />
      {/* bright core: the actual pointer */}
      <div
        ref={coreRef}
        className="absolute left-0 top-0 size-4 rounded-full opacity-0 mix-blend-screen will-change-transform"
        style={{
          background:
            "radial-gradient(circle, #fff 0%, rgba(255,250,235,0.95) 30%, rgba(255,245,225,0.4) 60%, rgba(255,245,225,0) 100%)",
          boxShadow: "0 0 12px 4px rgba(255,248,230,0.55), 0 0 32px 10px rgba(255,244,220,0.25)",
          transition: "opacity 200ms",
        }}
      />
    </div>
  );
}
