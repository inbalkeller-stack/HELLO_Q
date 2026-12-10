/* eslint-disable @next/next/no-img-element */
import { asset } from "@/lib/asset";

/**
 * The orchestra line-up from the Figma landing frame.
 * x / y / w / h are the instrument's bounds on the 1728 × 1117 desktop artboard.
 * Woodwinds on the left, the conductor's baton in the centre, brass on the right.
 */
export const instruments = [
  { name: "bassoon", label: "Bassoon", x: 114, y: 397, w: 80, h: 138 },
  { name: "saxophone", label: "Saxophone", x: 231, y: 379, w: 116, h: 145 },
  { name: "clarinet", label: "Clarinet", x: 412, y: 414, w: 44, h: 145 },
  { name: "oboe", label: "Oboe", x: 558, y: 373, w: 34, h: 138 },
  { name: "flute", label: "Flute", x: 655, y: 384, w: 106, h: 169 },
  { name: "baton", label: "Conductor's baton", x: 860, y: 406, w: 10, h: 134 },
  { name: "tuba", label: "Tuba", x: 978, y: 324, w: 170, h: 264 },
  { name: "trombone", label: "Trombone", x: 1158, y: 349, w: 116, h: 241 },
  { name: "trumpet", label: "Trumpet", x: 1274, y: 439, w: 128, h: 122 },
  { name: "horn", label: "French horn", x: 1417, y: 454, w: 127, h: 118 },
  { name: "baritone", label: "Baritone", x: 1563, y: 397, w: 117, h: 152 },
] as const;

const u = (n: number) => `calc(var(--u) * ${n})`;

/** Desktop: each instrument sits at its exact artboard position. */
export function InstrumentsArtboard() {
  return (
    <>
      {instruments.map((i) => (
        <img
          key={i.name}
          src={asset(`/instruments/${i.name}.svg`)}
          alt={i.label}
          width={i.w}
          height={i.h}
          className="absolute max-w-none"
          style={{ left: u(i.x), top: u(i.y), width: u(i.w), height: u(i.h) }}
        />
      ))}
    </>
  );
}

/** Mobile: the same line-up as a scrollable row, bottoms aligned. */
export function InstrumentsRow() {
  return (
    <div className="-mx-6 flex items-end gap-6 overflow-x-auto px-6 pb-2">
      {instruments.map((i) => (
        <img
          key={i.name}
          src={asset(`/instruments/${i.name}.svg`)}
          alt={i.label}
          width={i.w}
          height={i.h}
          className="shrink-0"
          style={{ width: i.w * 0.5, height: i.h * 0.5 }}
        />
      ))}
    </div>
  );
}
