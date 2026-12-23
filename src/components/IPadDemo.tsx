"use client";

import { useEffect, useRef } from "react";
import { asset } from "@/lib/asset";

/**
 * The iPad has the Figma mockup's size ("image 7", 602 × 848). Its screen has the iPad's own
 * proportions (834 × 1194), and so does the video (900 × 1288), so it fills the screen edge to edge.
 */
const VIDEO = { w: 900, h: 1288 };
export const BODY = { w: 602, h: 848 }; // design px, as in Figma
const BEZEL_X = 16; // design px
const SCREEN_W = BODY.w - 2 * BEZEL_X; // 570
const SCREEN_H = (SCREEN_W * VIDEO.h) / VIDEO.w; // ≈ 816
const BEZEL_Y = (BODY.h - SCREEN_H) / 2; // ≈ 16

/**
 * Captions that follow the recording: every element with data-cue="<id>" is shown (class q-in,
 * its words rise) while the video time is inside [from, to) and hidden otherwise.
 */
export type Cue = { id: string; from: number; to?: number };

/**
 * A clean space-black iPad (replacing the Figma mockup template "image 7") playing the recording of
 * the Q player (public/video/ipad-demo-8.mp4): the Q opening, "Where do you belong?", choosing the
 * wind and the instrument, the oboe part with Start and the conductor's 1 2 3 4 count, edit mode,
 * the library, and back to the part.
 *
 * The video has the iPad screen's proportions (834 × 1194): the opening and choice screens are scaled
 * to fill it (only plain white at the sides is trimmed); on the part, the last lines of the page come
 * from the player display (new_player_display3, the same page), aligned to it; the library panel
 * grows in its empty middle. The recorder's frame and dashed outline are cleaned off.
 *
 * Every time the iPad comes into view (in the scrolling panel) the video starts from the beginning and
 * loops; it pauses when the iPad leaves. `cues` show the captions beside the iPad in step with the
 * video. Muted, plays inline.
 */
export function IPadDemo({ className = "", style, cues = [] }: { className?: string; style?: React.CSSProperties; cues?: Cue[] }) {
  const deviceRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const el = deviceRef.current;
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
    v.addEventListener("ended", sync);

    const io = new IntersectionObserver(
      ([e]) => {
        inView = e.isIntersecting;
        if (inView) {
          v.currentTime = 0;
          if (reduce) {
            // no motion: show the end state (the library) with every caption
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
      v.removeEventListener("ended", sync);
    };
  }, [cues]);

  return (
    <div
      ref={deviceRef}
      className={`relative ${className}`}
      style={{
        aspectRatio: `${BODY.w} / ${BODY.h}`,
        borderRadius: `${(45 / BODY.w) * 100}% / ${(45 / BODY.h) * 100}%`,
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
      {/* screen: 20 design px inside the body, exactly the recording's shape */}
      <div
        className="absolute overflow-hidden bg-white"
        style={{
          inset: `${(BEZEL_Y / BODY.h) * 100}% ${(BEZEL_X / BODY.w) * 100}%`,
          borderRadius: `${(3 / SCREEN_W) * 100}% / ${(3 / SCREEN_H) * 100}%`, // nearly square, so nothing of the video (the X, the pencil) is cut
        }}
      >
        <video
          ref={videoRef}
          src={asset("/video/ipad-demo-8.mp4")}
          poster={asset("/video/ipad-demo-8-poster.webp")}
          muted
          loop
          playsInline
          preload="auto"
          aria-label="Recording of the Q player: choosing the instrument, the conductor’s 1 2 3 4 count on the oboe part, edit mode and the library"
          className="absolute inset-0 size-full object-cover"
        />
      </div>
    </div>
  );
}
