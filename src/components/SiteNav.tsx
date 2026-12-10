import Link from "next/link";

export const navItems = [
  { href: "/support", label: "Support" },
  { href: "/careers", label: "Careers" },
  { href: "/contact", label: "Contact" },
] as const;

/**
 * Top navigation. From Figma: medium weight at rest, bold + underlined on hover.
 * A hidden bold copy reserves the width so hovering doesn't shift the row.
 */
export function SiteNav({ className = "" }: { className?: string }) {
  return (
    <nav aria-label="Main" className={className}>
      <ul className="flex items-center gap-6 md:gap-[calc(var(--u)*48)]">
        {navItems.map((item) => (
          <li key={item.href}>
            <Link
              href={item.href}
              className="group inline-grid p-2 text-base leading-normal font-medium md:p-[calc(var(--u)*10)] md:text-[calc(var(--u)*20)]"
            >
              <span className="col-start-1 row-start-1 group-hover:font-bold group-hover:underline group-focus-visible:font-bold group-focus-visible:underline">
                {item.label}
              </span>
              <span aria-hidden className="invisible col-start-1 row-start-1 font-bold">
                {item.label}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
