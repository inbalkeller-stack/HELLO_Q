import Link from "next/link";
import type { ReactNode } from "react";

/**
 * A link that switches from Brygada to the dotted Doto font on hover — the Figma hover variants
 * of "Skip to Demo" (39:1240 → 39:1242) and of Contact / Careers / Sales (39:1212 → 39:1214,
 * 39:1217 → 39:1219, 39:1221 → 39:1223). Both spellings sit in one grid cell, so nothing shifts.
 */
export function DotoLink({ href, children, className = "" }: { href: string; children: ReactNode; className?: string }) {
  return (
    <Link href={href} className={`group inline-grid leading-normal outline-none ${className}`}>
      <span className="col-start-1 row-start-1 group-hover:invisible group-focus-visible:invisible">{children}</span>
      <span aria-hidden className="invisible col-start-1 row-start-1 font-doto group-hover:visible group-focus-visible:visible">
        {children}
      </span>
    </Link>
  );
}
