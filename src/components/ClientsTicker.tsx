/* eslint-disable @next/next/no-img-element */
import { asset } from "@/lib/asset";

/** Logos from Figma "Frame 124" (image 1–6), at their design sizes. */
const logos = [
  { file: "berliner-philharmoniker", name: "Berliner Philharmoniker", w: 281, h: 97 },
  { file: "ny-phil", name: "New York Philharmonic", w: 157, h: 98 },
  { file: "la-phil", name: "LA Phil", w: 101, h: 101 },
  { file: "israel-philharmonic", name: "Israel Philharmonic Orchestra", w: 101, h: 101 },
  { file: "royal-philharmonic", name: "Royal Philharmonic Orchestra", w: 186, h: 97 },
  { file: "concertgebouw", name: "Royal Concertgebouw Orchestra", w: 97, h: 97 },
] as const;

/**
 * The logos as an endless ticker: the row slides left continuously and loops seamlessly
 * (the set is repeated, and the track moves by exactly one set). Edges fade out.
 * `unit` is the CSS length of 1 design px (desktop: var(--u)); `gap` is 54 design px as in Figma.
 */
export function ClientsTicker({ unit = "1px", className = "", style }: { unit?: string; className?: string; style?: React.CSSProperties }) {
  const px = (n: number) => `calc(${unit} * ${n})`;
  const set = (copy: number) =>
    logos.map((l) => (
      <img
        key={`${copy}-${l.file}`}
        src={asset(`/clients/${l.file}.png`)}
        alt={copy === 0 ? l.name : ""}
        aria-hidden={copy === 0 ? undefined : true}
        width={l.w}
        height={l.h}
        className="shrink-0"
        style={{ width: px(l.w), height: px(l.h), marginRight: px(54) }}
      />
    ));
  return (
    <div
      className={`q-ticker overflow-hidden ${className}`}
      style={{ maskImage: "linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent)", ...style }}
    >
      <div className="q-ticker__track flex w-max items-center">
        {set(0)}
        {set(1)}
      </div>
    </div>
  );
}
