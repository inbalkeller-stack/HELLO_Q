/* eslint-disable @next/next/no-img-element */
import { asset } from "@/lib/asset";

type Logo = { file: string; name: string; w: number; h: number };

/** The two logo rows from Figma (Frame 126 and Frame 127), at their design sizes and gaps. */
export const logoRows: { gap: number; logos: Logo[] }[] = [
  {
    gap: 54,
    logos: [
      { file: "berliner-philharmoniker", name: "Berliner Philharmoniker", w: 281, h: 97 },
      { file: "ny-phil", name: "New York Philharmonic", w: 157, h: 98 },
      { file: "cleveland-orchestra", name: "The Cleveland Orchestra", w: 97, h: 97 },
      { file: "la-phil", name: "LA Phil", w: 101, h: 101 },
    ],
  },
  {
    gap: 132,
    logos: [
      { file: "israel-philharmonic", name: "Israel Philharmonic Orchestra", w: 101, h: 101 },
      { file: "royal-philharmonic", name: "Royal Philharmonic Orchestra", w: 186, h: 97 },
      { file: "concertgebouw", name: "Royal Concertgebouw Orchestra", w: 97, h: 97 },
    ],
  },
];

/**
 * One row of logos. All logos of the row rise out of the ground at the same time when the row
 * comes into view (and sink back when it leaves) — the row is one reveal group.
 * `unit` is the CSS length of 1 design px (desktop: var(--u)).
 */
export function LogoRow({
  row,
  group,
  unit = "1px",
  delay = 0,
  className = "",
  style,
}: {
  row: (typeof logoRows)[number];
  group: string;
  unit?: string;
  delay?: number;
  className?: string;
  style?: React.CSSProperties;
}) {
  const px = (n: number) => `calc(${unit} * ${n})`;
  return (
    <div className={`flex items-center ${className}`} style={{ gap: px(row.gap), ...style }}>
      {row.logos.map((l) => (
        <span key={l.file} data-reveal={group} className="q-ground shrink-0" style={{ width: px(l.w), height: px(l.h) }}>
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
}
