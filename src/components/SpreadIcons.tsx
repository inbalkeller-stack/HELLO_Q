"use client";
/* eslint-disable @next/next/no-img-element */
import { useEffect, useState } from "react";
import { asset } from "@/lib/asset";

/**
 * The instruments along the sides of the landing page. The Figma file has three spreads
 * ("MacBook Pro 16" - 1", "- 6", "- 7"), each with its own line-up of icons; the page moves
 * from one spread to the next on its own.
 * Each icon: [file, label, x, y, w, h] — its bounds on the 1728px-wide artboard.
 */
type Icon = readonly [string, string, number, number, number, number];

export const spreads: readonly (readonly Icon[])[] = [
  [
    // Figma 2:4
    ["bassoon", "Bassoon", 66, 132, 64.07, 111],
    ["flute", "Flute", 43, 306, 90.27, 124.2],
    ["trombone", "Trombone", 45, 507, 94, 195],
    ["clarinet", "Clarinet", 72, 794, 31, 103],
    ["cello", "Cello", 78, 1086, 205.67, 296.1],
    ["triangle", "Triangle", 1591, 132, 76, 52],
    ["saxophone", "Saxophone", 1593, 279, 56.33, 80.96],
    ["horn", "French horn", 1555, 402, 103, 96],
    ["oboe", "Oboe", 1616, 578, 24, 98],
    ["baton", "Conductor's baton", 1618.5, 755, 10, 134],
  ],
  [
    // Figma 39:960
    ["violin", "Violin", 49, 181, 98.39, 112.38],
    ["horn-tilt-left", "French horn", 27.74, 330.75, 135.52, 132.5],
    ["trumpet", "Trumpet", 0, 499, 161.47, 163.45],
    ["triangle", "Triangle", 60, 729, 76, 52],
    ["tuba", "Tuba", 1513, 169, 202, 262],
    ["clarinet", "Clarinet", 1597, 489, 31, 103],
    ["trombone", "Trombone", 1566, 662, 94, 195],
  ],
  [
    // Figma 39:1078
    ["cello-small", "Cello", 10, 120.8, 174.88, 251.76],
    ["oboe", "Oboe", 76, 417, 24, 98],
    ["baritone", "Baritone", 34, 582, 134, 173.8],
    ["saxophone", "Saxophone", 1601, 155, 56.33, 80.96],
    ["horn-tilt-right", "French horn", 1552, 331, 113.17, 107],
    ["trombone", "Trombone", 1592, 490, 94, 195],
    ["triangle", "Triangle", 1600, 756, 76, 52],
  ],
];

const HOLD = 3200; // ms each spread stays
const FADE = 700; // ms cross-fade, icons one after another

const u = (n: number) => `calc(var(--u) * ${n})`;

/** Advances through the spreads; respects reduced motion by swapping without the fade. */
function useSpread() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((n) => (n + 1) % spreads.length), HOLD + FADE);
    return () => clearInterval(t);
  }, []);
  return i;
}

/** Desktop: all three spreads are laid out; only the current one is visible. */
export function SpreadIconsArtboard() {
  const current = useSpread();
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0">
      {spreads.map((icons, s) =>
        icons.map(([file, , x, y, w, h], k) => (
          <img
            key={`${s}-${k}`}
            src={asset(`/icons/${file}.svg`)}
            alt=""
            width={Math.ceil(w)}
            height={Math.ceil(h)}
            className="absolute max-w-none transition-[opacity,transform] ease-out motion-reduce:transition-none"
            style={{
              left: u(x),
              top: u(y),
              width: u(w),
              height: u(h),
              opacity: s === current ? 1 : 0,
              transform: s === current ? "none" : "translateY(calc(var(--u) * 14))",
              transitionDuration: `${FADE}ms`,
              transitionDelay: s === current ? `${FADE * 0.6 + k * 60}ms` : `${k * 40}ms`,
            }}
          />
        )),
      )}
    </div>
  );
}

/** Mobile: the current spread as a row, bottoms aligned. */
export function SpreadIconsRow() {
  const current = useSpread();
  return (
    <div className="relative">
      {spreads.map((icons, s) => (
        <div
          key={s}
          aria-hidden={s !== current}
          className={`flex items-end justify-between gap-3 transition-opacity duration-700 motion-reduce:transition-none ${
            s === 0 ? "" : "absolute inset-0"
          }`}
          style={{ opacity: s === current ? 1 : 0 }}
        >
          {icons.map(([file, label, , , w, h], k) => (
            <img
              key={k}
              src={asset(`/icons/${file}.svg`)}
              alt={s === current ? label : ""}
              width={Math.ceil(w)}
              height={Math.ceil(h)}
              className="min-w-0 shrink"
              style={{ width: w * 0.32, height: "auto", maxHeight: 96 }}
            />
          ))}
        </div>
      ))}
    </div>
  );
}
