"use client";

import { useEffect, useRef, useState } from "react";
import { asset } from "@/lib/asset";

/** The live Q player prototype shown on the iPad's screen. */
export const PROTOTYPE_URL = "https://inbalkeller-stack.github.io/Q/?v=fe48b847";

/** iPad portrait viewport the prototype is rendered at, then scaled to the screen. */
const VIEW = { w: 820, h: 1180 };

/**
 * A clean space-black iPad (replacing the Figma mockup template "image 7", without its
 * checkerboard background), with the live Q player prototype running on its screen.
 * The prototype is rendered at a real iPad portrait size (820 × 1180) and scaled to fit the screen,
 * so it looks exactly as it does on a tablet. It stays interactive.
 */
export function IPadPrototype({ className = "", style }: { className?: string; style?: React.CSSProperties }) {
  const screenRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0);
  const [load, setLoad] = useState(false); // start loading the prototype once the page itself has loaded
  const [ready, setReady] = useState(false); // prototype loaded → fade it in over the placeholder

  useEffect(() => {
    const el = screenRef.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => setScale(entry.contentRect.width / VIEW.w));
    ro.observe(el);
    const go = () => setLoad(true);
    if (document.readyState === "complete") go();
    else window.addEventListener("load", go, { once: true });
    return () => {
      ro.disconnect();
      window.removeEventListener("load", go);
    };
  }, []);

  return (
    <div
      className={`relative ${className}`}
      style={{
        aspectRatio: "602 / 848",
        borderRadius: "7.5% / 5.3%",
        background: "linear-gradient(145deg, #2b2b2e 0%, #0c0c0e 18%, #050506 60%, #19191b 100%)",
        boxShadow:
          "inset 0 0 0 1.5px #3a3a3d, inset 0 0 0 3px #0a0a0b, 0 30px 60px -20px rgba(0,0,0,0.7)",
        ...style,
      }}
    >
      {/* front camera */}
      <span
        aria-hidden
        className="absolute left-1/2 rounded-full"
        style={{ top: "1.2%", width: "1.1%", aspectRatio: "1", transform: "translateX(-50%)", background: "#1d1d22", boxShadow: "inset 0 0 0 1px #2c2c33" }}
      />
      {/* screen: 20 design px inside the 602 × 848 body (insets in % of the iPad itself) */}
      <div
        ref={screenRef}
        className="absolute overflow-hidden bg-white"
        style={{ inset: "2.36% 3.32%", borderRadius: "4.6% / 3.2%" }}
      >
        {/* instant placeholder: the prototype's first frame, so the screen is never blank */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={asset("/photo/prototype-first-frame.webp")}
          alt=""
          width={560}
          height={806}
          className="absolute inset-0 size-full object-cover"
        />
        {scale > 0 && load && (
          <iframe
            src={PROTOTYPE_URL}
            title="Q player prototype"
            onLoad={() => setReady(true)}
            className="absolute left-0 top-0 origin-top-left border-0 bg-white transition-opacity duration-300"
            style={{ width: VIEW.w, height: VIEW.h, transform: `scale(${scale})`, opacity: ready ? 1 : 0 }}
          />
        )}
      </div>
    </div>
  );
}
