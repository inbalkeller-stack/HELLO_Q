"use client";

/* eslint-disable @next/next/no-img-element */
import { useEffect, useState } from "react";
import { asset } from "@/lib/asset";
import { logoRows } from "@/components/ClientsRows";

/**
 * The client logos in one centered slot that switches between the two Figma rows:
 * row 1 (Frame 126) rises out of the ground, after a while it sinks while row 2 (Frame 127)
 * rises in its place, then back again, and so on. Each row's logos move at the same time.
 * The whole slot is a reveal group, so it also rises / sinks with scrolling like everything else.
 * `unit` is the CSS length of 1 design px (desktop: var(--u)). Positioned `relative` unless a
 * className with its own positioning (e.g. "absolute") is given.
 */
export function LogoSwitcher({
  group,
  unit = "1px",
  hold = 3200,
  className = "",
  style,
}: {
  group: string;
  unit?: string;
  hold?: number;
  className?: string;
  style?: React.CSSProperties;
}) {
  const [active, setActive] = useState(0);
  const [switched, setSwitched] = useState(false);
  const px = (n: number) => `calc(${unit} * ${n})`;

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => {
      setActive((a) => (a + 1) % logoRows.length);
      setSwitched(true);
    }, hold);
    return () => window.clearInterval(id);
  }, [hold]);

  const height = Math.max(...logoRows.flatMap((r) => r.logos.map((l) => l.h)));

  return (
    <div data-reveal={group} className={className || "relative"} style={{ height: px(height), ...style }}>
      {logoRows.map((row, i) => {
        const isActive = i === active;
        // the incoming row waits until the outgoing one has sunk; the outgoing one leaves at once
        const delay = isActive ? (switched ? 380 : 150) : 0;
        return (
          <div
            key={i}
            aria-hidden={!isActive}
            className={`q-logo-layer absolute inset-0 flex items-center justify-center ${isActive ? "is-active" : ""}`}
            style={{ gap: px(row.gap) }}
          >
            {row.logos.map((l) => (
              <span key={l.file} className="q-ground shrink-0" style={{ width: px(l.w), height: px(l.h) }}>
                <img
                  src={asset(`/clients/${l.file}.webp`)}
                  alt={l.name}
                  width={l.w}
                  height={l.h}
                  className="q-from-ground block size-full"
                  style={{ "--d": `${delay}ms` } as React.CSSProperties}
                />
              </span>
            ))}
          </div>
        );
      })}
    </div>
  );
}
