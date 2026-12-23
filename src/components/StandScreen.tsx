"use client";
/* eslint-disable @next/next/no-img-element -- static export, plain image */

import { useEffect, useRef, useState } from "react";
import { asset } from "@/lib/asset";

/**
 * The music stand (public/photo/music-stand-5.webp, 1024 × 1536, the Figma stand box 734 × 1101) with
 * the recording of the Q player playing on the tablet that stands on it (Figma NEW Q3: the iPad mockup
 * is gone; the lines come out of this tablet). The video (900 × 1288, the iPad screen's proportions)
 * is mapped onto the tablet's screen in the photo's perspective with a CSS matrix3d, recomputed when
 * the stand is resized; its corners are rounded like the glass, and a faint reflection, a fall-off and
 * an edge shade over it make it read as a lit screen behind glass.
 *
 * Every time the stand comes into view (in the scrolling panel) the video starts from the beginning and
 * loops; it pauses when the stand leaves. `cues` show the captions beside the stand in step with it.
 */
/** A caption that follows the video: every element with data-cue="<id>" is shown while the video time is in [from, to). */
export type Cue = { id: string; from: number; to?: number };

const IMG = { w: 1024, h: 1536 };
const VIDEO = { w: 900, h: 1288 };
/**
 * The tablet screen's corners in the stand image (TL, TR, BR, BL), in image px: the four edges of the
 * lit glass fitted from the photo's pixels (inside the black border, not the metal rim), crossed, and
 * each edge pushed 2.5 px outward so the video meets the border with no gap.
 */
const QUAD: [number, number][] = [
  [383.8, 237.6],
  [639.6, 239.1],
  [675.9, 588.4],
  [420.0, 595.9],
];
/** The screen's corner radius, in video px (≈ 3.3% of its width, like the glass in the photo). */
const RADIUS = 30;

/** 3×3 homography mapping the unit rectangle (0,0)-(w,h) onto the quad, as a CSS matrix3d. */
function quadMatrix(w: number, h: number, q: [number, number][]) {
  const src = [
    [0, 0],
    [w, 0],
    [w, h],
    [0, h],
  ];
  // solve A·x = b for the 8 unknowns (a b c d e f g h) with i = 1
  const A: number[][] = [];
  const b: number[] = [];
  for (let k = 0; k < 4; k++) {
    const [x, y] = src[k];
    const [X, Y] = q[k];
    A.push([x, y, 1, 0, 0, 0, -x * X, -y * X]);
    b.push(X);
    A.push([0, 0, 0, x, y, 1, -x * Y, -y * Y]);
    b.push(Y);
  }
  // Gaussian elimination
  const n = 8;
  for (let i = 0; i < n; i++) {
    let p = i;
    for (let r = i + 1; r < n; r++) if (Math.abs(A[r][i]) > Math.abs(A[p][i])) p = r;
    [A[i], A[p]] = [A[p], A[i]];
    [b[i], b[p]] = [b[p], b[i]];
    for (let r = i + 1; r < n; r++) {
      const f = A[r][i] / A[i][i];
      for (let c = i; c < n; c++) A[r][c] -= f * A[i][c];
      b[r] -= f * b[i];
    }
  }
  const x = new Array(n).fill(0);
  for (let i = n - 1; i >= 0; i--) {
    let s = b[i];
    for (let c = i + 1; c < n; c++) s -= A[i][c] * x[c];
    x[i] = s / A[i][i];
  }
  const [a1, b1, c1, d1, e1, f1, g1, h1] = x;
  return `matrix3d(${a1},${d1},0,${g1},${b1},${e1},0,${h1},0,0,1,0,${c1},${f1},0,1)`;
}

export function StandScreen({ className = "", style, imgClassName = "", cues = [] }: { className?: string; style?: React.CSSProperties; imgClassName?: string; cues?: Cue[] }) {
  const boxRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [scale, setScale] = useState(0);

  // follow the stand's rendered size
  useEffect(() => {
    const el = boxRef.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setScale(el.getBoundingClientRect().width / IMG.w));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // play while in view, captions in step with the video
  useEffect(() => {
    const el = boxRef.current;
    const v = videoRef.current;
    if (!el || !v) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let inView = false;
    let raf = 0;
    const sync = () => {
      const t = v.currentTime;
      for (const c of cues) {
        const on = inView && t >= c.from && (c.to === undefined || t < c.to);
        document.querySelectorAll<HTMLElement>(`[data-cue="${c.id}"]`).forEach((n) => n.classList.toggle("q-in", on));
      }
    };
    const tick = () => {
      sync();
      raf = v.paused ? 0 : requestAnimationFrame(tick);
    };
    const onPlay = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };
    v.addEventListener("play", onPlay);
    v.addEventListener("seeked", sync);
    const io = new IntersectionObserver(
      ([e]) => {
        inView = e.isIntersecting;
        if (inView) {
          v.currentTime = 0;
          if (reduce) {
            v.currentTime = 25; // a frame in edit mode
            cues.forEach((c) => document.querySelectorAll<HTMLElement>(`[data-cue="${c.id}"]`).forEach((n) => n.classList.add("q-in")));
            return;
          }
          v.play().catch(() => {});
        } else {
          v.pause();
        }
        sync();
      },
      { root: el.closest("[data-reveal-root]"), threshold: 0.35 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      v.removeEventListener("play", onPlay);
      v.removeEventListener("seeked", sync);
    };
  }, [cues]);

  const q = QUAD.map(([x, y]) => [x * scale, y * scale] as [number, number]);
  return (
    <div ref={boxRef} className={`overflow-hidden ${className}`} style={{ aspectRatio: `${IMG.w} / ${IMG.h}`, ...style }}>
      <img
        src={asset("/photo/music-stand-5.webp")}
        alt="An orchestra music stand with a tablet on it playing the Q player"
        width={IMG.w}
        height={IMG.h}
        loading="eager"
        decoding="async"
        className={`absolute inset-0 size-full max-w-none ${imgClassName}`}
      />
      {/* the screen: video + glass, mapped onto the tablet's glass in the photo's perspective */}
      <div
        aria-hidden={false}
        className="absolute left-0 top-0 overflow-hidden"
        style={{
          width: VIDEO.w,
          height: VIDEO.h,
          borderRadius: RADIUS,
          transformOrigin: "0 0",
          transform: scale ? quadMatrix(VIDEO.w, VIDEO.h, q) : "scale(0)",
          backfaceVisibility: "hidden",
          outline: "1px solid transparent", // smooth (antialiased) edges under the 3D transform
          background: "#000",
        }}
      >
        <video
          ref={videoRef}
          src={asset("/video/ipad-demo-10.mp4")}
          poster={asset("/video/ipad-demo-10-poster.webp")}
          muted
          loop
          playsInline
          preload="auto"
          aria-label="Recording of the Q player on the stand's tablet: choosing the instrument, the conductor’s 1 2 3 4 count on the oboe part, edit mode and the library"
          className="absolute inset-0 size-full max-w-none"
          // a lit display in a dim room: a touch below paper white, slightly softer contrast
          style={{ filter: "brightness(0.93) contrast(0.97) saturate(0.95)" }}
        />
        {/* glass: a faint diagonal reflection of the room, light falling off toward the bottom, and the
            soft shade where the glass meets the black border */}
        <span
          className="pointer-events-none absolute inset-0"
          style={{
            borderRadius: RADIUS,
            background:
              "linear-gradient(118deg, rgba(255,255,255,0) 22%, rgba(255,255,255,0.13) 34%, rgba(255,255,255,0.04) 44%, rgba(255,255,255,0) 56%), linear-gradient(180deg, rgba(255,255,255,0.05) 0%, rgba(0,0,0,0) 40%, rgba(0,0,0,0.07) 100%)",
            boxShadow: "inset 0 0 26px 2px rgba(0,0,0,0.28), inset 0 0 3px 1px rgba(0,0,0,0.35)",
          }}
        />
      </div>
    </div>
  );
}
