"use client";

import { useEffect, useRef } from "react";
import { asset } from "@/lib/asset";

/**
 * The orchestra screen recording behind the page (Figma "Screen Recording … 1" in NEW Q3):
 * cropped to the frame, with the Figma layer blur baked in, looping seamlessly, muted.
 * Visitors who ask for reduced motion get the still poster frame.
 */
export function BackgroundVideo({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => {
      if (mq.matches) v.pause();
      else v.play().catch(() => {});
    };
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  return (
    <video
      ref={ref}
      className={className}
      src={asset("/video/orchestra-loop.mp4")}
      poster={asset("/video/orchestra-loop-poster.jpg")}
      autoPlay
      muted
      loop
      playsInline
      preload="auto"
      aria-hidden
    />
  );
}
