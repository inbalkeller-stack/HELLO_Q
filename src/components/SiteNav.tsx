import { DotoLink } from "@/components/DotoLink";

export const navItems = [
  { href: "/contact", label: "Contact" },
  { href: "/careers", label: "Careers" },
  { href: "/sales", label: "Sales" },
] as const;

/**
 * Top navigation — the Figma components Contact (39:1213), Careers (39:1218) and Sales (39:1222),
 * as placed in "Frame 116": Brygada 1918 Regular 17px, white, 10px padding, 46px apart;
 * on hover each one turns to Doto.
 */
export function SiteNav({ className = "" }: { className?: string }) {
  return (
    <nav aria-label="Main" className={className}>
      <ul className="flex items-start gap-6 text-lg md:gap-[calc(var(--u)*46)] md:text-[calc(var(--u)*17)]">
        {navItems.map((item) => (
          <li key={item.href}>
            <DotoLink href={item.href} className="p-2 md:p-[calc(var(--u)*10)]">
              {item.label}
            </DotoLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}
