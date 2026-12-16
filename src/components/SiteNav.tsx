import { FrameButton } from "@/components/FrameButton";

export const navItems = [
  { href: "/contact", label: "Contact" },
  { href: "/careers", label: "Careers" },
  { href: "/sales", label: "Sales" },
] as const;

/**
 * Top navigation: the Figma button components Contact (65:2529), Careers (65:2536) and
 * Sales (65:2541), as placed in NEW Q3 "Frame 122": Brygada 1918 Regular 17px, white,
 * 10px padding, 61px apart. On hover a frame is drawn around the label (see FrameButton).
 */
export function SiteNav({ className = "" }: { className?: string }) {
  return (
    <nav aria-label="Main" className={className}>
      <ul className="flex items-end gap-4 text-base md:gap-[calc(var(--u)*61)] md:text-[calc(var(--u)*17)]">
        {navItems.map((item) => (
          <li key={item.href}>
            <FrameButton href={item.href} className="p-2 md:p-[calc(var(--u)*10)]">
              {item.label}
            </FrameButton>
          </li>
        ))}
      </ul>
    </nav>
  );
}
