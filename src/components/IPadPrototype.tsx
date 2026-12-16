"use client";

import { useEffect, useRef, useState } from "react";
import { asset } from "@/lib/asset";

/** The live Q player prototype shown on the iPad's screen. */
export const PROTOTYPE_URL = "https://inbalkeller-stack.github.io/Q/?v=fe48b847";

/** iPad portrait viewport the prototype is rendered at, then scaled to the screen. */
const VIEW = { w: 820, h: 1180 };

/* The prototype remembers its instrument in this browser's storage (same site, so it is shared):
   with "remember me" on, after its loading animation it opens the player directly. */
const KEYS = { pick: "q.instrument", remember: "q.remember", pen: "q.pen.prefs.v10" } as const;
const WANT: Record<string, string> = {
  [KEYS.pick]: "oboe", // part box: "oboe ||"
  [KEYS.remember]: "1",
  [KEYS.pen]: JSON.stringify({ brush: "pen", c: 4, s: 0.35, e: 0 }), // black pen
};

const readStore = (k: string) => {
  try { return localStorage.getItem(k); } catch { return null; }
};
const writeStore = (k: string, v: string | null) => {
  try { if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch {}
};

/**
 * A clean space-black iPad (replacing the Figma mockup template "image 7"), with the live Q player
 * prototype running on its screen at real iPad portrait size (820 × 1180), scaled to fit.
 *
 * Every time the iPad comes into view (in the scrolling panel), the prototype starts afresh, so its
 * loading animation plays; then it opens straight on the oboe part ("oboe ||") with the pencil open
 * (tool column, black pen) — the player screen from the reference. Visitors can use it from there.
 * The visitor's own prototype settings in this browser are put back once it is open. While it starts,
 * the screen shows the prototype's first frame, so it is never blank.
 */
export function IPadPrototype({ className = "", style }: { className?: string; style?: React.CSSProperties }) {
  const deviceRef = useRef<HTMLDivElement>(null);
  const screenRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLIFrameElement>(null);
  const saved = useRef<Record<string, string | null> | null>(null);
  const [scale, setScale] = useState(0);
  const [run, setRun] = useState(0); // 0 = stopped; each new value starts the prototype again
  const [ready, setReady] = useState(false);

  // fit the 820 × 1180 prototype to the screen
  useEffect(() => {
    const el = screenRef.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => setScale(entry.contentRect.width / VIEW.w));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // start the prototype afresh each time the iPad comes into view; stop it when it leaves
  useEffect(() => {
    const el = deviceRef.current;
    if (!el) return;
    const restore = () => {
      if (!saved.current) return;
      Object.entries(saved.current).forEach(([k, v]) => writeStore(k, v));
      saved.current = null;
    };
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          if (!saved.current) saved.current = Object.fromEntries(Object.keys(WANT).map((k) => [k, readStore(k)]));
          Object.entries(WANT).forEach(([k, v]) => writeStore(k, v));
          setReady(false);
          setRun((r) => r + 1);
        } else {
          setRun(0);
          setReady(false);
          restore();
        }
      },
      { root: el.closest("[data-reveal-root]"), threshold: 0.35 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      restore();
    };
  }, []);

  // when the prototype has loaded: wait for its loading animation to finish, then open the pencil
  const onLoad = () => {
    setReady(true);
    let doc: Document | undefined;
    try { doc = frameRef.current?.contentWindow?.document; } catch { doc = undefined; }
    if (!doc) return;
    const started = Date.now();
    const timer = window.setInterval(() => {
      const load = doc!.getElementById("loadScreen");
      const edit = doc!.getElementById("editBtn");
      const inPlayer = !!(load?.hidden && edit);
      if (!inPlayer && Date.now() - started < 15000) return;
      window.clearInterval(timer);
      if (inPlayer && !doc!.body.classList.contains("is-editing")) window.setTimeout(() => edit!.click(), 450);
      if (saved.current) {
        Object.entries(saved.current).forEach(([k, v]) => writeStore(k, v));
        saved.current = null;
      }
    }, 150);
  };

  return (
    <div
      ref={deviceRef}
      className={`relative ${className}`}
      style={{
        aspectRatio: "602 / 848",
        borderRadius: "7.5% / 5.3%",
        background: "linear-gradient(145deg, #2b2b2e 0%, #0c0c0e 18%, #050506 60%, #19191b 100%)",
        boxShadow: "inset 0 0 0 1.5px #3a3a3d, inset 0 0 0 3px #0a0a0b, 0 30px 60px -20px rgba(0,0,0,0.7)",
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
      <div ref={screenRef} className="absolute overflow-hidden bg-white" style={{ inset: "2.36% 3.32%", borderRadius: "4.6% / 3.2%" }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={asset("/photo/prototype-first-frame.webp")}
          alt=""
          width={560}
          height={806}
          className="absolute inset-0 size-full object-cover"
        />
        {scale > 0 && run > 0 && (
          <iframe
            key={run}
            ref={frameRef}
            src={PROTOTYPE_URL}
            title="Q player prototype"
            onLoad={onLoad}
            className="absolute left-0 top-0 origin-top-left border-0 bg-white transition-opacity duration-200"
            style={{ width: VIEW.w, height: VIEW.h, transform: `scale(${scale})`, opacity: ready ? 1 : 0 }}
          />
        )}
      </div>
    </div>
  );
}
