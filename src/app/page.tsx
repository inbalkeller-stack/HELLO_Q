/* eslint-disable @next/next/no-img-element */
import { DotoLink } from "@/components/DotoLink";
import { asset } from "@/lib/asset";
import { SiteNav } from "@/components/SiteNav";
import { RiseText } from "@/components/RiseText";
import { QMarkDraw, qMarkEnd } from "@/components/QMarkDraw";

/**
 * Landing page — Figma file q-site, frame "NEW Q3" (1728 × 1868).
 * A blurred orchestra hall fills the background; a dark wine panel holds the line-up of
 * instruments, the music stand with the tablet and the copy. The Q mark, "Que, play perfect."
 * and the Contact / Careers / Sales buttons sit above the panel.
 * Desktop (md+): every element keeps its artboard position, scaled by --u (1 design px = 100vw / 1728).
 * Mobile: the same content stacked.
 */

const u = (n: number) => `calc(var(--u) * ${n})`;

/** Instruments along the top of the panel: [file, label, x, y, w, h] on the artboard. */
const lineUp: readonly (readonly [string, string, number, number, number, number])[] = [
  ["horn", "French horn", 163, 348, 56.91, 53.04],
  ["oboe", "Oboe", 263, 346, 13.26, 54.14],
  ["cello", "Cello", 323, 342, 57.51, 82.8],
  ["baton", "Conductor's baton", 410, 346, 4.97, 73.76],
  ["trumpet-q3-left", "Trumpet", 454, 347, 73.13, 73.45],
  ["clarinet", "Clarinet", 550, 354, 17.13, 56.91],
  ["trombone-q3", "Trombone", 604, 362, 108.96, 54.52],
  ["flute-q3", "Flute", 728, 348, 49.1, 78.33],
  ["bassoon", "Bassoon", 814, 356, 35.4, 61.33],
  ["triangle", "Triangle", 914, 380, 41.99, 28.73],
  ["horn", "French horn", 1021, 371, 56.91, 53.04],
  ["saxophone-q3", "Saxophone", 1110, 367, 52.49, 65.75],
  ["oboe", "Oboe", 1199, 369, 13.26, 54.14],
  ["cello", "Cello", 1240, 360, 57.51, 82.8],
  ["baton", "Conductor's baton", 1312, 362, 4.97, 74.22],
  ["trumpet-q3-right", "Trumpet", 1331.96, 361.36, 73.21, 72.74],
  ["baritone", "Baritone", 1441, 358, 64.64, 83.98],
  ["clarinet", "Clarinet", 1548, 369, 17.13, 56.91],
];

const panelBg = "#20060a";
const panelText = "#f0e6e6";

/**
 * Thin callout line, positioned by its centre line like the Figma vector. On load it is drawn
 * from its start (left end, or top end) like the button frames: `delay` and `dur` in ms.
 */
function Rule({ x, y, w = 0, h = 0, delay, dur }: { x: number; y: number; w?: number; h?: number; delay: number; dur: number }) {
  const t = 2.09;
  const horizontal = h === 0;
  const box = horizontal
    ? { left: u(x), top: u(y - t / 2), width: u(w), height: u(t) }
    : { left: u(x - t / 2), top: u(y), width: u(t), height: u(h) };
  return (
    <span
      aria-hidden
      className={`absolute ${horizontal ? "q-draw-x" : "q-draw-y"}`}
      style={{ ...box, background: panelText, animationDelay: `${delay}ms`, animationDuration: `${dur}ms` }}
    />
  );
}

/*
 * Load choreography: the Q mark draws itself and "Que, play perfect." rises; the instruments
 * appear left to right; then beside the music stand the left text rises word by word, its line
 * is drawn toward the stand, the right callout is drawn (out from the stand, then down) and the
 * right text rises.
 */
const queCopy = ["Que,", "play", "perfect."] as const;
const leftCopy = ["we are the future", "of music sheets."] as const;
const rightCopy = ["we have the sound to sheet tech in real life.", "musicians dont need to count break bars anymore with Q."] as const;
const T = {
  logo: 150, // Q mark draws itself
  que: qMarkEnd(150) - 100, // then "Que, play perfect." rises
  icons: 500, // instruments rise out of the ground left to right, 70ms apart
  iconStep: 70,
  left: 1500,
  leftLine: 2350,
  rightLineX: 2800,
  rightLineY: 2920,
  right: 3200,
};

function QueMark({ className = "", style }: { className?: string; style?: React.CSSProperties }) {
  return (
    <p className={`leading-normal ${className}`} style={{ color: "#fff8f8", ...style }}>
      <RiseText lines={queCopy} start={T.que} step={120} />
    </p>
  );
}

export default function Home() {
  return (
    <>
      {/* Desktop artboard */}
      <main className="relative hidden aspect-[1728/1868] w-full overflow-hidden bg-black md:block">
        <img
          src={asset("/photo/orchestra-hall.jpg")}
          alt=""
          width={1195}
          height={1292}
          className="fixed inset-0 h-svh w-screen max-w-none object-cover object-top"
        />

        <QMarkDraw
          start={T.logo}
          className="absolute max-w-none"
          style={{ left: u(131), top: u(207), width: u(81), height: u(86.65) }}
        />
        <QueMark className="absolute" style={{ left: u(205), top: u(219), width: u(75), fontSize: u(14.78) }} />

        {/* Figma "Frame 122": the three button components, 38px tall row at (1241, 260) */}
        <div className="absolute flex items-end" style={{ left: u(1241), top: u(260), height: u(38) }}>
          <SiteNav />
        </div>

        {/* The panel; it runs past the bottom of the frame */}
        <section
          className="absolute"
          style={{ left: u(142), top: u(304), width: u(1444.69), bottom: 0, background: panelBg }}
        >
          <h1 className="sr-only">Q is the future of the orchestras. We are the future of music sheets.</h1>
        </section>

        {lineUp.map(([file, label, x, y, w, h], i) => (
          <span key={i} className="q-ground absolute" style={{ left: u(x), top: u(y), width: u(w), height: u(h) }}>
            <img
              src={asset(`/icons/${file}.svg`)}
              alt={label}
              width={Math.ceil(w)}
              height={Math.ceil(h)}
              className="q-from-ground block size-full max-w-none"
              style={{ animationDelay: `${T.icons + T.iconStep * i}ms` }}
            />
          </span>
        ))}

        <img
          src={asset("/photo/music-stand-tablet.png")}
          alt="A music stand holding a tablet that shows sheet music"
          width={539}
          height={808}
          className="absolute max-w-none"
          style={{ left: u(628), top: u(537), width: u(450.49), height: u(675.74) }}
        />

        <p
          className="absolute whitespace-nowrap leading-normal"
          style={{ left: u(426), top: u(646), padding: u(8.36), fontSize: u(21.737), color: panelText }}
        >
          <RiseText lines={leftCopy} start={T.left} />
        </p>
        <Rule x={435} y={716.51} w={293} delay={T.leftLine} dur={420} />
        <Rule x={990} y={717} w={31} delay={T.rightLineX} dur={120} />
        <Rule x={1021} y={716} h={159.31} delay={T.rightLineY} dur={300} />
        <p
          className="absolute leading-normal"
          style={{ left: u(1030), top: u(855), width: u(460.66), fontSize: u(21.737), color: panelText }}
        >
          <RiseText lines={rightCopy} start={T.right} step={70} />
        </p>

        <div className="absolute" style={{ left: u(186.31), top: u(977.02), color: panelText }}>
          <DotoLink href="/demo" className="p-[calc(var(--u)*8.36)] text-[calc(var(--u)*21.737)]">
            Skip to Demo
          </DotoLink>
        </div>
      </main>

      {/* Mobile */}
      <main className="relative min-h-svh overflow-hidden bg-black md:hidden">
        <img
          src={asset("/photo/orchestra-hall.jpg")}
          alt=""
          width={1195}
          height={1292}
          className="fixed inset-0 h-svh w-screen object-cover object-top"
        />
        <div className="relative flex items-start justify-between px-4 pt-6">
          <div className="flex items-start gap-2">
            <QMarkDraw start={T.logo} className="h-auto w-14" />
            <QueMark className="pt-2 text-xs" />
          </div>
          <SiteNav />
        </div>
        <section className="relative mx-3 mt-10 flex flex-col gap-8 px-5 py-8" style={{ background: panelBg, color: panelText }}>
          <h1 className="sr-only">Q is the future of the orchestras. We are the future of music sheets.</h1>
          <div className="-mx-5 flex items-end gap-4 overflow-x-auto px-5 pb-2">
            {lineUp.map(([file, label, , , w, h], i) => (
              <span key={i} className="q-ground shrink-0" style={{ width: w * 0.7, height: h * 0.7 }}>
                <img
                  src={asset(`/icons/${file}.svg`)}
                  alt={label}
                  width={Math.ceil(w)}
                  height={Math.ceil(h)}
                  className="q-from-ground block size-full"
                  style={{ animationDelay: `${T.icons + T.iconStep * i}ms` }}
                />
              </span>
            ))}
          </div>
          <p className="text-xl leading-normal">
            <RiseText lines={leftCopy} start={T.left} />
          </p>
          <img
            src={asset("/photo/music-stand-tablet.png")}
            alt="A music stand holding a tablet that shows sheet music"
            width={539}
            height={808}
            className="mx-auto h-auto w-4/5 max-w-sm"
          />
          <p className="text-lg leading-normal">
            <RiseText lines={rightCopy} start={900} step={60} />
          </p>
          <DotoLink href="/demo" className="self-start text-xl">
            Skip to Demo
          </DotoLink>
        </section>
      </main>
    </>
  );
}
