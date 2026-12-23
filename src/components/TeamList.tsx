"use client";
/* eslint-disable @next/next/no-img-element -- static export, plain SVG icons */

import { useEffect, useRef, useState } from "react";
import { asset } from "@/lib/asset";
import { RiseText } from "@/components/RiseText";
import { teamMembers } from "@/components/teamData";

/**
 * Our team (Figma NEW Q3 Frame 130). Each name has an instrument; the big icon beside the list
 * (the oboe in Figma, 1122, 3987.5, 59 × 241) shows the instrument of the name under the pointer
 * (or with keyboard focus): the old one sinks and the new one rises. Each row is a full-width band,
 * and the icon also follows the row under a still pointer while the panel scrolls. With no row
 * under the pointer, the instrument changes by itself every 2.5 s, person after person.
 */


/** Icon artwork sizes (from Figma), fitted into the oboe's slot: at most 160 wide, 241 tall. */
const ICONS = {
  oboe: { w: 59, h: 241 },
  choir: { w: 51, h: 44 },
  clarinet: { w: 18, h: 57 },
  flute: { w: 76, h: 121 },
  tuba: { w: 52, h: 80 },
} as const;
const SLOT = { cx: 1151.5, bottom: 4228.4, w: 160, h: 241 };
const fit = (k: keyof typeof ICONS) => {
  const { w, h } = ICONS[k];
  const s = Math.min(SLOT.w / w, SLOT.h / h);
  return { w: w * s, h: h * s };
};

const u = (n: number) => `calc(var(--u) * ${n})`;

export function TeamList({ color }: { color: string }) {
  const [active, setActive] = useState(-1); // the row under the pointer (or focused), -1 = none
  const [auto, setAuto] = useState(0); // otherwise the instrument changes by itself every 2.5 s
  const listRef = useRef<HTMLUListElement>(null);
  useEffect(() => {
    const t = window.setInterval(() => setAuto((a) => (a + 1) % teamMembers.length), 2500);
    return () => window.clearInterval(t);
  }, []);
  const shown = active >= 0 ? active : auto;

  // scrolling moves the rows under a still pointer: follow the row that is now under it
  useEffect(() => {
    const list = listRef.current;
    const panel = list?.closest("[data-reveal-root]");
    if (!list || !panel) return;
    let x = -1;
    let y = -1;
    const onMove = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
    };
    const onScroll = () => {
      if (x < 0) return;
      const row = document.elementFromPoint(x, y)?.closest<HTMLElement>("[data-team-row]");
      setActive(row && list.contains(row) ? Number(row.dataset.teamRow) : -1);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    panel.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      panel.removeEventListener("scroll", onScroll);
    };
  }, []);
  const current = teamMembers[shown].icon;
  const kinds = Object.keys(ICONS) as (keyof typeof ICONS)[];
  return (
    <>
      {/* each row is a full-width band across the panel (x 142–1587, 55.8 tall, the text in the
          middle), so wherever the pointer is in the section, the row under it is "hovered" */}
      <ul ref={listRef} onMouseLeave={() => setActive(-1)}>
        {teamMembers.map((m, i) => (
          <li
            key={m.name}
            data-team-row={i}
            data-reveal={`team-${i}`}
            onMouseEnter={() => setActive(i)}
            onMouseMove={() => setActive(i)}
            className="absolute flex items-center whitespace-nowrap leading-[1.15]"
            style={{ left: u(142), width: u(1445), top: u(3962 + 55.8 * i - 16.4), height: u(55.8), paddingLeft: u(293.4), fontSize: u(20), color }}
          >
            <span tabIndex={0} onFocus={() => setActive(i)} onBlur={() => setActive(-1)} className="inline-block cursor-default outline-none">
              <RiseText lines={[m.name]} start={150} step={50} />
            </span>
            {/* hovered: a line under the name runs out to the instrument icon */}
            <span
              aria-hidden
              className={`q-team-line pointer-events-none absolute${active === i ? " is-on" : ""}`}
              style={{ left: u(293.4), top: `calc(50% + ${u(15)})`, width: u(SLOT.cx - fit(m.icon as keyof typeof ICONS).w / 2 - 28 - 435), height: u(1.5), background: color }}
            />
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
              alt={on ? `${teamMembers[shown].label} (${teamMembers[shown].name.split(",")[0]})` : ""}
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
