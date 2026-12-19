"use client";
/* eslint-disable @next/next/no-img-element -- static export, plain SVG icons */

import { useState } from "react";
import { asset } from "@/lib/asset";
import { RiseText } from "@/components/RiseText";
import { teamMembers } from "@/components/teamData";

/**
 * Our team (Figma NEW Q3 Frame 130). Each name has an instrument; the big icon beside the list
 * (the oboe in Figma, 1122, 3341, 59 × 241) shows the instrument of the name under the pointer
 * (or with keyboard focus): the old one sinks and the new one rises. With no name hovered the slot
 * is empty.
 */


/** Icon artwork sizes (from Figma), fitted into the oboe's slot: at most 160 wide, 241 tall. */
const ICONS = {
  oboe: { w: 59, h: 241 },
  choir: { w: 51, h: 44 },
  clarinet: { w: 18, h: 57 },
  flute: { w: 76, h: 121 },
  tuba: { w: 52, h: 80 },
} as const;
const SLOT = { cx: 1151.5, bottom: 3582, w: 160, h: 241 };
const fit = (k: keyof typeof ICONS) => {
  const { w, h } = ICONS[k];
  const s = Math.min(SLOT.w / w, SLOT.h / h);
  return { w: w * s, h: h * s };
};

const u = (n: number) => `calc(var(--u) * ${n})`;

export function TeamList({ color }: { color: string }) {
  const [active, setActive] = useState(-1);
  const current = active >= 0 ? teamMembers[active].icon : null;
  const kinds = Object.keys(ICONS) as (keyof typeof ICONS)[];
  return (
    <>
      <ul onMouseLeave={() => setActive(-1)}>
        {teamMembers.map((m, i) => (
          <li
            key={m.name}
            data-reveal={`team-${i}`}
            className="absolute whitespace-nowrap leading-[1.15]"
            style={{ left: u(435.4), top: u(3331 + 55.8 * i), fontSize: u(20), color }}
          >
            <span
              tabIndex={0}
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              onBlur={() => setActive(-1)}
              className="inline-block cursor-default outline-none"
            >
              <RiseText lines={[m.name]} start={150} step={50} />
            </span>
          </li>
        ))}
      </ul>
      {/* the instrument slot: one icon per kind, stacked; the current one is up */}
      <div
        data-reveal="team-icon"
        aria-live="polite"
        className="absolute overflow-hidden"
        style={{ left: u(SLOT.cx - SLOT.w / 2 - 20), top: u(SLOT.bottom - SLOT.h - 10), width: u(SLOT.w + 40), height: u(SLOT.h + 10) }}
      >
        {kinds.map((k) => {
          const { w, h } = fit(k);
          const on = k === current;
          return (
            <img
              key={k}
              src={asset(`/icons/team-${k}.svg`)}
              alt={on && active >= 0 ? `${teamMembers[active].label} (${teamMembers[active].name.split(",")[0]})` : ""}
              aria-hidden={!on}
              width={Math.round(w)}
              height={Math.round(h)}
              className={`q-team-icon absolute max-w-none${on ? " is-on" : ""}`}
              style={{ left: u(20 + (SLOT.w - w) / 2), top: u(10 + SLOT.h - h), width: u(w), height: u(h) }}
            />
          );
        })}
      </div>
    </>
  );
}
