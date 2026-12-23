"use client";
/* eslint-disable @next/next/no-img-element -- static export, plain image */

import { useCallback, useEffect, useRef, useState } from "react";
import { asset } from "@/lib/asset";

/**
 * A playable prototype of the Q player (Figma "new player display3", 562.6 × 805.4, the same page as
 * public/photo/player-display.webp, 834 × 1194), in an iPad that fills the Figma box. Everything below is in the display's own
 * pixels; the stage is scaled to the box it is given.
 *
 * - Start, as in the app's recording: the button fades, the first bar's 27-bar rest turns into the
 *   conductor's count, four numbered beats on the staff line with the current beat red, ≈ 0.95 s a
 *   beat; each time the count comes round to 1 the bar number in the top bar goes up. After the 27
 *   bars of rest the page is back as it was and Start returns.
 * - The pencil turns edit mode on (its cell turns black, as in the app): pick a colour or the eraser
 *   on the right and draw on the sheet.
 * - Nothing is kept: the drawings live only in this page, so every refresh starts clean.
 */
const W = 834;
const H = 1194;
const BEAT = 950; // ms, measured from the recording
const REST_BARS = 27;
/** The first bar's multi-bar rest (x 137–259, on the middle staff line y ≈ 97.5) and the four
 *  beats drawn over it, placed as in the recording. */
const REST = { x0: 137, x1: 260, y: 97.5 };
const BEAT_X = [153.1, 186.8, 220.5, 254.2];
const BEZEL = 34; // the iPad's black border, in display pixels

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
  const [playing, setPlaying] = useState(false);
  const [tick, setTick] = useState(0); // beats since Start
  const [edit, setEdit] = useState(false);
  const [tool, setTool] = useState<Tool>("#ff0400");
  const timers = useRef<number[]>([]);

  useEffect(() => {
    const el = boxRef.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setK(el.getBoundingClientRect().width / (W + 2 * BEZEL)));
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
    setTick(0);
    setPlaying(true);
    const total = REST_BARS * 4;
    for (let i = 1; i < total; i++) timers.current.push(window.setTimeout(() => setTick(i), i * BEAT));
    timers.current.push(window.setTimeout(() => setPlaying(false), total * BEAT));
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

  const beat = tick % 4;
  const barNumber = playing ? Math.floor(tick / 4) + 1 : 1;
  const bz = BEZEL * k;
  return (
    <div ref={boxRef} className={`select-none ${className}`} style={{ aspectRatio: `${W + 2 * BEZEL} / ${H + 2 * BEZEL}`, ...style }}>
      {/* the iPad (it fills the box given): a black border with rounded corners and the front camera */}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 block"
        style={{ borderRadius: 62 * k, background: "#0c0c0c", boxShadow: `inset 0 0 0 ${Math.max(1, 2.5 * k)}px #3a3a3c, 0 ${18 * k}px ${50 * k}px rgba(0,0,0,0.45)` }}
      >
        <span className="absolute block rounded-full" style={{ left: "50%", top: bz / 2 - 4 * k, width: 8 * k, height: 8 * k, marginLeft: -4 * k, background: "#26262a" }} />
      </span>
      <div className="absolute overflow-hidden bg-white" style={{ left: bz, top: bz, width: W * k, height: H * k, borderRadius: 26 * k }}>
      <div className="absolute left-0 top-0 origin-top-left" style={{ width: W, height: H, transform: `scale(${k})` }}>
        <img src={asset("/photo/player-display.webp")} alt="The Q player: Dvořák, Symphony No. 8, the oboe part" width={W} height={H} className="absolute inset-0 size-full max-w-none" draggable={false} />

        {/* the conductor's count over the 27-bar rest: four numbered beats, the current one red */}
        {playing && (
          <span aria-hidden className="absolute block" style={{ left: REST.x0, top: REST.y - 8, width: REST.x1 - REST.x0, height: 16 }}>
            <span className="absolute inset-0 block bg-white" />
            <span className="absolute block bg-black" style={{ left: 0, right: 0, top: 7.4, height: 1.3 }} />
            {BEAT_X.map((x, b) => (
              <span
                key={b}
                className="absolute flex items-center justify-center rounded-full text-white"
                style={{ left: x - REST.x0 - 7.5, top: 0.5, width: 15, height: 15, fontSize: 10.5, lineHeight: 1, fontFamily: "var(--font-serif)", background: b === beat ? "#ff2a12" : "#000" }}
              >
                {b + 1}
              </span>
            ))}
          </span>
        )}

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
        <button
          type="button"
          onClick={start}
          tabIndex={playing ? -1 : 0}
          aria-hidden={playing}
          className={`absolute flex items-center justify-center rounded-[50%] bg-black text-white transition-opacity duration-500${playing ? " pointer-events-none opacity-0" : " q-start"}`}
          style={{ left: W / 2 - 74, top: 430, width: 148, height: 84, fontSize: 30, fontFamily: "var(--font-serif)" }}
        >
          Start
        </button>
      </div>
      </div>
    </div>
  );
}
