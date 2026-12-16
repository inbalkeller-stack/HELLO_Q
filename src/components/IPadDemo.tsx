"use client";

import { useEffect, useRef } from "react";
import { asset } from "@/lib/asset";

/**
 * A clean space-black iPad (replacing the Figma mockup template "image 7") playing the recorded
 * walkthrough of the Q player prototype (public/video/ipad-demo.mp4): the loading animation, the
 * questions, then the oboe player with the pencil.
 *
 * The recording is a little wider than the iPad screen, so it fills the screen's width (nothing cut
 * off) and sits at the top, on the same white as the page. Every time the iPad comes into view (in the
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
      <div className="absolute overflow-hidden bg-white" style={{ inset: "2.36% 3.32%", borderRadius: "4.6% / 3.2%" }}>
        <video
          ref={videoRef}
          src={asset("/video/ipad-demo.mp4")}
          poster={asset("/video/ipad-demo-poster.webp")}
          muted
          loop
          playsInline
          preload="auto"
          aria-label="Recording of the Q player prototype: loading, choosing the instrument, then the oboe part with the pencil"
          className="absolute inset-0 size-full object-contain object-top"
        />
      </div>
    </div>
  );
}
