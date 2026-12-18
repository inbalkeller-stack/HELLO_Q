import { FrameButton } from "@/components/FrameButton";

/** The tabs. Each one scrolls to its section further down the same page. */
export const navItems = [
  { id: "contact", label: "Contact" },
  { id: "our-team", label: "Our team" },
  { id: "careers", label: "Careers" },
  { id: "download", label: "Download now" },
] as const;

/**
 * Top navigation: the Figma button components as placed in NEW Q3 "Frame 122":
 * Contact, Our team, Careers, Download now — Brygada 1918 Regular 17px, white, 10px padding, 41px apart.
 * On hover a frame is drawn around the label (see FrameButton); a click scrolls the red panel to
 * the section. `prefix` matches the section ids of the layout (desktop "" / mobile "m-").
 */
export function SiteNav({ className = "", prefix = "" }: { className?: string; prefix?: string }) {
  return (
    <nav aria-label="Main" className={className}>
      <ul className="flex items-end gap-1 text-base md:gap-[calc(var(--u)*41)] md:text-[calc(var(--u)*17)]">
        {navItems.map((item) => (
          <li key={item.id}>
            <FrameButton href={`#${prefix}${item.id}`} className="whitespace-nowrap p-2 md:p-[calc(var(--u)*10)]">
              {item.label}
            </FrameButton>
          </li>
        ))}
      </ul>
    </nav>
  );
}
