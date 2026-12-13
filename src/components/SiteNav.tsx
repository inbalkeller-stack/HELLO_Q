import Link from "next/link";

export const navItems = [
  { href: "/contact", label: "Contact" },
  { href: "/careers", label: "Careers" },
  { href: "/sales", label: "Sales" },
] as const;

/** Top navigation (Figma "Frame 108"): Roboto 17px, white, 64px apart. */
export function SiteNav({ className = "" }: { className?: string }) {
  return (
    <nav aria-label="Main" className={className}>
      <ul className="flex items-start gap-8 font-sans text-base md:gap-[calc(var(--u)*64)] md:text-[calc(var(--u)*17)]">
        {navItems.map((item) => (
          <li key={item.href}>
            <Link
              href={item.href}
              className="leading-normal underline-offset-4 hover:underline focus-visible:underline"
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
