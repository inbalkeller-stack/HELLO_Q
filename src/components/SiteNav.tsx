import { FrameButton } from "@/components/FrameButton";

/** The tabs. Each one scrolls to its section further down the same page. */
export const navItems = [
  { id: "our-team", label: "Our team", w: 86 },
  { id: "careers", label: "Careers", w: 82 },
  { id: "features", label: "Features", w: 86 },
  { id: "download", label: "Download now", w: 138 },
] as const;

/**
 * Top navigation: the Figma button components as placed in NEW Q3 "Frame 122":
 * Our team, Careers, Features, Download now — Brygada 1918 Regular 17px, white; on desktop each button
 * has its Figma size (86 / 86 / 82 / 138 × 38, label 10px in and 9px down), 43px apart.
 * On hover a frame is drawn around the label (see FrameButton); a click scrolls the red panel to
 * the section. `prefix` matches the section ids of the layout (desktop "" / mobile "m-").
 */
export function SiteNav({ className = "", prefix = "" }: { className?: string; prefix?: string }) {
  return (
    <nav aria-label="Main" className={className}>
      <ul className="flex items-end gap-1 text-base md:items-start md:gap-[calc(var(--u)*43)] md:text-[calc(var(--u)*17)]">
        {navItems.map((item) => (
          <li key={item.id}>
            <FrameButton
              href={`#${prefix}${item.id}`}
              style={{ "--w": `calc(var(--u) * ${item.w})` } as React.CSSProperties}
              className="whitespace-nowrap p-2 md:h-[calc(var(--u)*38)] md:w-[var(--w)] md:px-[calc(var(--u)*10)] md:pb-0 md:pt-[calc(var(--u)*9)] md:leading-[calc(20/17)]"
            >
              {item.label}
            </FrameButton>
          </li>
        ))}
      </ul>
    </nav>
  );
}
