"use client";

import { useEffect, useRef } from "react";
import { asset } from "@/lib/asset";

/** The recording is 900 × 1110; the iPad's screen takes exactly that shape (no white strip). */
const VIDEO = { w: 900, h: 1110 };
const BEZEL = 20; // design px
const SCREEN_W = 562; // design px, as in the Figma mockup
const SCREEN_H = (SCREEN_W * VIDEO.h) / VIDEO.w; // ≈ 693
export const BODY = { w: SCREEN_W + 2 * BEZEL, h: SCREEN_H + 2 * BEZEL }; // ≈ 602 × 733

/**
 * A clean space-black iPad (replacing the Figma mockup template "image 7") playing the recorded
 * walkthrough of the Q player prototype (public/video/ipad-demo.mp4): the loading animation, the
 * questions, then the oboe player with the pencil.
 *
 * The iPad is shaped around the recording: same width as the Figma mockup (602), its screen exactly the
 * recording's proportions, so the video fills it edge to edge with nothing cut off. Every time the iPad comes into view (in the
 * scrolling panel) the video starts again from the beginning; it loops while it stays, and pauses
 * when it leaves. Muted, plays inline.
 */
export function IPadDemo({ className = "", style }: { className?: string; style?: React.CSSProperties }) {
  const deviceRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const el = deviceRef.current;
    const v = videoRef.current;
    if (!el || !v) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          v.currentTime = 0;
          if (!reduce) v.play().catch(() => {});
        } else {
          v.pause();
        }
      },
      { root: el.closest("[data-reveal-root]"), threshold: 0.35 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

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
          inset: `${(BEZEL / BODY.h) * 100}% ${(BEZEL / BODY.w) * 100}%`,
          borderRadius: `${(26 / SCREEN_W) * 100}% / ${(26 / SCREEN_H) * 100}%`,
        }}
      >
        <video
          ref={videoRef}
          src={asset("/video/ipad-demo.mp4")}
          poster={asset("/video/ipad-demo-poster.webp")}
          muted
          loop
          playsInline
          preload="auto"
          aria-label="Recording of the Q player prototype: loading, choosing the instrument, then the oboe part with the pencil"
          className="absolute inset-0 size-full object-cover"
        />
      </div>
    </div>
  );
}
