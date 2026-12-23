"use client";
/* eslint-disable @next/next/no-img-element -- static export, plain image */

import { useCallback, useEffect, useRef, useState } from "react";
import { asset } from "@/lib/asset";

/**
 * A playable prototype of the Q player (Figma "new player display3", 562.6 × 805.4, the same page as
 * public/photo/player-display.webp, 834 × 1194). Everything below is in the display's own pixels; the
 * stage is scaled to the box it is given.
 *
 * - Start: the 1 2 3 4 count-in on the first bar (the 27-bar rest), then the music "plays": the bar
 *   being played is lit and a playhead runs through it, bar by bar down the page, while the bar
 *   number in the top bar counts. At the end the Start button comes back.
 * - The pencil turns edit mode on (its cell turns black, as in the app): pick a colour or the eraser
 *   on the right and draw on the sheet.
 * - Nothing is kept: the drawings live only in this page, so every refresh starts clean.
 */
const W = 834;
const H = 1194;
const BEAT = 520; // ms (≈ 115 bpm)
const BAR = BEAT * 4;

/** Systems: staff top / bottom line (y) and barlines (x, first = where the bar starts), by eye. */
const SYSTEMS: { top: number; bottom: number; bars: number[] }[] = [
  { top: 81, bottom: 112, bars: [135, 276.5, 340, 400, 464, 532, 615, 696, 782] },
  { top: 184, bottom: 215, bars: [60, 207, 315, 422, 482, 597, 782] },
  { top: 286, bottom: 318, bars: [60, 212, 388, 584, 782] },
  { top: 382, bottom: 414, bars: [60, 218, 422, 544, 698, 782] },
  { top: 492, bottom: 522, bars: [60, 232, 394, 506, 604, 734, 782] },
  { top: 600, bottom: 632, bars: [60, 213.5, 366.5, 525, 579, 659, 782] },
  { top: 698, bottom: 728, bars: [60, 232.5, 356.5, 540, 659, 782] },
  { top: 794, bottom: 824, bars: [60, 219, 386.5, 456, 559, 672.5, 727.5, 782] },
  { top: 894, bottom: 925, bars: [60, 170, 260, 337.5, 415, 531.5, 696.5, 784] },
  { top: 986, bottom: 1018, bars: [60, 227.5, 314, 484, 627.5, 782] },
  { top: 1080, bottom: 1111, bars: [60, 107.5, 165, 218.5, 288.5, 387.5, 441.5, 550, 592.5, 685, 782] },
];
/** Every bar in order: x from / to and its staff (the first bar is the count-in). */
const BARS = SYSTEMS.flatMap((s) => s.bars.slice(0, -1).map((x, i) => ({ x0: x, x1: s.bars[i + 1], top: s.top, bottom: s.bottom })));

/** The palette on the right (x 800–834): the eraser, then the colours. */
const PALETTE = [
  { id: "eraser", y: 35, label: "Eraser" },
  { id: "#2f86ff", y: 70, label: "Blue", swatch: "#aad7ff" },
  { id: "#e6b800", y: 105, label: "Yellow", swatch: "#fcfa96" },
  { id: "#ff9c73", y: 140, label: "Peach", swatch: "#ffdbc7" },
  { id: "#ff0400", y: 175, label: "Red", swatch: "#ff0400" },
  { id: "#000000", y: 210, label: "Black", swatch: "#000000" },
] as const;
type Tool = (typeof PALETTE)[number]["id"];

export function PlayerPrototype({ className = "", style }: { className?: string; style?: React.CSSProperties }) {
  const boxRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [k, setK] = useState(0); // stage scale
  const [phase, setPhase] = useState<"idle" | "count" | "play">("idle");
  const [beat, setBeat] = useState(-1); // count-in beat 0..3
  const [bar, setBar] = useState(0); // index into BARS while playing (1.. = after the count-in)
  const [edit, setEdit] = useState(false);
  const [tool, setTool] = useState<Tool>("#ff0400");
  const timers = useRef<number[]>([]);

  useEffect(() => {
    const el = boxRef.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setK(el.getBoundingClientRect().width / W));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // the drawing canvas: sharp at the shown size
  useEffect(() => {
    const c = canvasRef.current;
    if (!c || !k) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 3);
    const px = Math.round(W * k * dpr);
    if (c.width !== px) {
      // keep what was drawn when the size changes
      const old = document.createElement("canvas");
      old.width = c.width;
      old.height = c.height;
      old.getContext("2d")?.drawImage(c, 0, 0);
      c.width = px;
      c.height = Math.round(H * k * dpr);
      if (old.width) c.getContext("2d")?.drawImage(old, 0, 0, c.width, c.height);
    }
  }, [k]);

  const clearTimers = () => {
    timers.current.forEach((t) => window.clearTimeout(t));
    timers.current = [];
  };
  useEffect(() => clearTimers, []);

  const start = useCallback(() => {
    clearTimers();
    setPhase("count");
    setBar(0);
    for (let b = 0; b < 4; b++) timers.current.push(window.setTimeout(() => setBeat(b), b * BEAT));
    const playFrom = 4 * BEAT;
    timers.current.push(
      window.setTimeout(() => {
        setPhase("play");
        setBeat(-1);
        setBar(1);
      }, playFrom),
    );
    for (let i = 2; i < BARS.length; i++) timers.current.push(window.setTimeout(() => setBar(i), playFrom + (i - 1) * BAR));
    timers.current.push(
      window.setTimeout(() => {
        setPhase("idle");
        setBar(0);
      }, playFrom + (BARS.length - 1) * BAR),
    );
  }, []);

  // drawing (edit mode only)
  const drawing = useRef<{ x: number; y: number } | null>(null);
  const toCanvas = (e: React.PointerEvent) => {
    const c = canvasRef.current!;
    const r = c.getBoundingClientRect();
    return { x: ((e.clientX - r.left) / r.width) * c.width, y: ((e.clientY - r.top) / r.height) * c.height, s: c.width / W };
  };
  const onDown = (e: React.PointerEvent) => {
    if (!edit) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    const p = toCanvas(e);
    drawing.current = p;
    onMove(e);
  };
  const onMove = (e: React.PointerEvent) => {
    if (!edit || !drawing.current) return;
    const ctx = canvasRef.current!.getContext("2d")!;
    const p = toCanvas(e);
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    if (tool === "eraser") {
      ctx.globalCompositeOperation = "destination-out";
      ctx.lineWidth = 22 * p.s;
    } else {
      ctx.globalCompositeOperation = "source-over";
      const marker = tool === "#e6b800" || tool === "#ff9c73"; // the light colours are highlighters
      ctx.strokeStyle = tool === "#e6b800" ? "#ffe45c" : tool === "#ff9c73" ? "#ffbfa3" : tool;
      ctx.lineWidth = (marker ? 12 : 3) * p.s;
    }
    ctx.beginPath();
    ctx.moveTo(drawing.current.x, drawing.current.y);
    ctx.lineTo(p.x + 0.01, p.y);
    ctx.stroke();
    drawing.current = p;
  };
  const onUp = () => {
    drawing.current = null;
  };

  const cur = BARS[bar];
  const barNumber = phase === "play" ? bar : 1;
  const countBar = BARS[0];
  return (
    <div ref={boxRef} className={`select-none overflow-hidden bg-white ${className}`} style={{ aspectRatio: `${W} / ${H}`, ...style }}>
      <div className="absolute left-0 top-0 origin-top-left" style={{ width: W, height: H, transform: `scale(${k})` }}>
        <img src={asset("/photo/player-display.webp")} alt="The Q player: Dvořák, Symphony No. 8, the oboe part" width={W} height={H} className="absolute inset-0 size-full max-w-none" draggable={false} />

        {/* the bar being played: lit, with the playhead running through it */}
        {phase === "play" && cur && (
          <>
            <span
              aria-hidden
              className="absolute"
              style={{ left: cur.x0, top: cur.top - 16, width: cur.x1 - cur.x0, height: cur.bottom - cur.top + 32, background: "rgba(255,4,0,0.08)", borderRadius: 3 }}
            />
            <span
              key={bar}
              aria-hidden
              className="q-playhead absolute"
              style={{ left: cur.x0, top: cur.top - 16, height: cur.bottom - cur.top + 32, width: 2.5, background: "#ff0400", "--w": `${cur.x1 - cur.x0}px`, animationDuration: `${BAR}ms` } as React.CSSProperties}
            />
          </>
        )}

        {/* the count-in: four beats on the first bar, the current one red */}
        {phase === "count" &&
          [0, 1, 2, 3].map((b) => (
            <span
              key={b}
              aria-hidden
              className="absolute rounded-full transition-transform duration-150"
              style={{
                left: countBar.x0 + ((countBar.x1 - countBar.x0) * (b + 0.5)) / 4 - 9,
                top: (countBar.top + countBar.bottom) / 2 - 9,
                width: 18,
                height: 18,
                background: b === beat ? "#ff0400" : "#111",
                transform: b <= beat ? "scale(1)" : "scale(0)",
                boxShadow: b === beat ? "0 0 0 4px rgba(255,4,0,0.18)" : "none",
              }}
            />
          ))}

        {/* bar number in the top bar */}
        <span aria-live="polite" className="absolute flex items-center justify-center bg-white" style={{ left: 600, top: 3, width: 55, height: 30, fontSize: 25, fontFamily: "var(--font-serif)", color: "#000" }}>
          {barNumber}
        </span>

        {/* drawing layer */}
        <canvas
          ref={canvasRef}
          aria-label={edit ? "Draw on the sheet" : undefined}
          onPointerDown={onDown}
          onPointerMove={onMove}
          onPointerUp={onUp}
          onPointerCancel={onUp}
          className="absolute"
          style={{ left: 0, top: 35, width: 800, height: H - 35, mixBlendMode: "multiply", cursor: edit ? (tool === "eraser" ? "cell" : "crosshair") : "default", touchAction: edit ? "none" : "auto" }}
        />

        {/* pencil: edit mode on / off (the cell turns black, as in the app) */}
        <button
          type="button"
          aria-pressed={edit}
          aria-label="Pencil: draw on the sheet"
          onClick={() => setEdit((v) => !v)}
          className="absolute flex items-center justify-center"
          style={{ left: 721, top: 1, width: 112, height: 33, background: edit ? "#000" : "transparent" }}
        >
          {edit && (
            <svg width="22" height="26" viewBox="0 0 22 26" fill="none" aria-hidden>
              <path d="M4 21 L16 3 L19 5 L7 23 Z" stroke="#fff" strokeWidth="1.6" />
              <path d="M4 21 L3 25 L7 23" stroke="#fff" strokeWidth="1.6" />
            </svg>
          )}
        </button>

        {/* palette: eraser + colours (they work in edit mode) */}
        {PALETTE.map((p) => (
          <button
            key={p.id}
            type="button"
            aria-label={p.label}
            aria-pressed={edit && tool === p.id}
            onClick={() => {
              setTool(p.id);
              setEdit(true);
            }}
            className="absolute"
            style={{
              left: 800,
              top: p.y,
              width: 34,
              height: 35,
              outline: edit && tool === p.id ? "3px solid #000" : "none",
              outlineOffset: -3,
              boxShadow: edit && tool === p.id && p.id === "#000000" ? "inset 0 0 0 3px #fff" : "none",
            }}
          />
        ))}

        {/* Start */}
        {phase === "idle" && (
          <button
            type="button"
            onClick={start}
            className="q-start absolute flex items-center justify-center rounded-[50%] bg-black text-white"
            style={{ left: W / 2 - 74, top: 430, width: 148, height: 84, fontSize: 30, fontFamily: "var(--font-serif)" }}
          >
            Start
          </button>
        )}
      </div>
    </div>
  );
}
