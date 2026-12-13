"use client";
/* eslint-disable @next/next/no-img-element */
import { useEffect, useState } from "react";
import { asset } from "@/lib/asset";

/**
 * The instruments along the sides of the landing page. The Figma file has three spreads
 * ("MacBook Pro 16" - 1", "- 6", "- 7"), each with its own line-up of icons; the page moves
 * from one spread to the next on its own, swapping one icon at a time.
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

const HOLD = 2600; // ms a spread stays complete
const STEP = 110; // ms between two swaps: one icon at a time, quick enough to notice

const u = (n: number) => `calc(var(--u) * ${n})`;

/**
 * Going from one spread to the next, the icons are swapped one at a time (a hard cut, like
 * flipping between the Figma frames). Each swap takes one icon away and puts the next spread's
 * icon in on the same side of the page; the swaps alternate left and right.
 */
type Swap = { out?: number; in?: number };
function swapsBetween(from: number, to: number): Swap[] {
  const side = (s: number, left: boolean) =>
    spreads[s].map((ic, k) => ({ k, left: ic[2] < 864 })).filter((i) => i.left === left).map((i) => i.k);
  const lanes = [true, false].map((left) => {
    const o = side(from, left), n = side(to, left);
    return Array.from({ length: Math.max(o.length, n.length) }, (_, i) => ({ out: o[i], in: n[i] }));
  });
  const seq: Swap[] = [];
  for (let i = 0; i < Math.max(lanes[0].length, lanes[1].length); i++) {
    if (lanes[0][i]) seq.push(lanes[0][i]);
    if (lanes[1][i]) seq.push(lanes[1][i]);
  }
  return seq;
}

function useSpread() {
  const [state, setState] = useState({ from: 0, step: 0 });
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let from = 0, step = 0;
    let t: ReturnType<typeof setTimeout>;
    const tick = () => {
      const n = swapsBetween(from, (from + 1) % spreads.length).length;
      step = reduce ? n : step + 1;
      if (step >= n) { from = (from + 1) % spreads.length; step = 0; setState({ from, step }); t = setTimeout(tick, HOLD); return; }
      setState({ from, step });
      t = setTimeout(tick, STEP);
    };
    t = setTimeout(tick, HOLD);
    return () => clearTimeout(t);
  }, []);
  const { from, step } = state;
  const to = (from + 1) % spreads.length;
  const done = swapsBetween(from, to).slice(0, step);
  const gone = new Set(done.map((d) => d.out)), come = new Set(done.map((d) => d.in));
  // is icon k of spread s on screen now
  return (s: number, k: number) => (s === from && !gone.has(k)) || (s === to && step > 0 && come.has(k));
}

/** Desktop: all three spreads are laid out; only the icons on screen now are visible. */
export function SpreadIconsArtboard() {
  const shown = useSpread();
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
            className="absolute max-w-none"
            style={{ left: u(x), top: u(y), width: u(w), height: u(h), visibility: shown(s, k) ? "visible" : "hidden" }}
          />
        )),
      )}
    </div>
  );
}

/** Mobile: the line-up as a row; the icons swap one at a time just the same. */
export function SpreadIconsRow() {
  const shown = useSpread();
  const n = Math.max(...spreads.map((sp) => sp.length));
  return (
    <div className="flex items-end justify-between gap-3">
      {Array.from({ length: n }, (_, k) => {
        const s = spreads.findIndex((sp, i) => k < sp.length && shown(i, k));
        if (s < 0) return null;
        const [file, label, , , w, h] = spreads[s][k];
        return (
          <img
            key={`${s}-${k}`}
            src={asset(`/icons/${file}.svg`)}
            alt={label}
            width={Math.ceil(w)}
            height={Math.ceil(h)}
            className="min-w-0 shrink"
            style={{ width: w * 0.32, height: "auto", maxHeight: 96 }}
          />
        );
      })}
    </div>
  );
}
