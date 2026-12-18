import type { ReactNode } from "react";

/**
 * The Figma button components Contact / Our team (65:2529), Careers (65:2536) and Download now (65:2541).
 * At rest: just the label. On hover (Variant2): an open rectangle is drawn around the label,
 * a 1px stroke that builds from one edge until it is complete. It starts at the open
 * bottom-right corner, runs left along the bottom, up the left side, across the top
 * and down the right side, stopping short of the bottom so the corner stays open,
 * as in the component. On leaving it unbuilds in reverse.
 * The buttons link to sections of the same page (#contact …), which the page scrolls to.
 */
export function FrameButton({ href, children, className = "", style }: { href: string; children: ReactNode; className?: string; style?: React.CSSProperties }) {
  return (
    <a href={href} style={style} className={`q-frame-btn inline-block leading-normal outline-none ${className}`}>
      <span className="q-frame-btn__label">
        {children}
        <span aria-hidden className="q-frame-btn__frame">
          <i className="q-frame-btn__b" />
          <i className="q-frame-btn__l" />
          <i className="q-frame-btn__t" />
          <i className="q-frame-btn__r" />
        </span>
      </span>
    </a>
  );
}
