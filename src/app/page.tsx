/* eslint-disable @next/next/no-img-element */
import { asset } from "@/lib/asset";
import { SiteNav, navItems } from "@/components/SiteNav";
import { RiseText } from "@/components/RiseText";
import { QMarkDraw, qMarkEnd } from "@/components/QMarkDraw";
import { RevealOnView } from "@/components/RevealOnView";
import { IPadDemo, type Cue } from "@/components/IPadDemo";
import { LogoSwitcher } from "@/components/LogoSwitcher";
import { PanelWheel } from "@/components/PanelWheel";

/**
 * The whole site is this one page — Figma file q-site, frame "NEW Q3" (1728 wide).
 * A fixed orchestra video background; a dark wine panel runs down the page holding the line-up of
 * instruments, "Hi, We are your cue!", the music stand with its two callouts, lines running down
 * to an iPad playing a recording of the Q player prototype, "Our Clients" with two rows of logos, and below
 * them the sections Contact / Our team / Careers / Download now that the tabs scroll to.
 * Desktop (md+): the top part keeps its artboard positions, scaled by --u (1 design px = 100vw / 1728).
 * Mobile: the same content stacked.
 */

const u = (n: number) => `calc(var(--u) * ${n})`;

/** Instruments along the top of the panel: [file, label, x, y, w, h] on the artboard. */
const lineUp: readonly (readonly [string, string, number, number, number, number])[] = [
  ["horn", "French horn", 163, 343, 56.91, 53.04],
  ["oboe", "Oboe", 263, 341, 13.26, 54.14],
  ["cello", "Cello", 323, 337, 57.51, 82.8],
  ["baton", "Conductor's baton", 410, 341, 4.97, 73.76],
  ["trumpet-q3-left", "Trumpet", 454, 342, 73.13, 73.45],
  ["clarinet", "Clarinet", 550, 349, 17.13, 56.91],
  ["trombone-q3", "Trombone", 604, 357, 108.96, 54.52],
  ["flute-q3", "Flute", 728, 343, 49.1, 78.33],
  ["bassoon", "Bassoon", 814, 351, 35.4, 61.33],
  ["triangle", "Triangle", 914, 375, 41.99, 28.73],
  ["horn", "French horn", 1021, 366, 56.91, 53.04],
  ["saxophone-q3", "Saxophone", 1110, 362, 52.49, 65.75],
  ["oboe", "Oboe", 1199, 364, 13.26, 54.14],
  ["cello", "Cello", 1240, 355, 57.51, 82.8],
  ["baton", "Conductor's baton", 1312, 357, 4.97, 74.22],
  ["trumpet-q3-right", "Trumpet", 1331.96, 356.36, 73.21, 72.74],
  ["baritone", "Baritone", 1441, 353, 64.64, 83.98],
  ["clarinet", "Clarinet", 1548, 364, 17.13, 56.91],
];

const panelBg = "#20060a";
/** Shown under the logos: Q is a concept brand, so the orchestras are not real clients. */
const CLIENTS_NOTE =
  "Student concept project. Orchestra logos are shown for illustration only; these orchestras are not clients of, or affiliated with, Q.";
const panelText = "#f0e6e6";
const PANEL = { x: 142, y: 299, w: 1444.69 };
const HERO_H = 3634; // artboard height: down to the bottom of the wine panel (299 + 3335); the sections follow inside the panel

/**
 * Thin callout line, positioned by its centre line like the Figma vector. On load it is drawn
 * from its start (left end, or top end) like the button frames: `delay` and `dur` in ms.
 */
function Rule({ x, y, w = 0, h = 0, delay, dur, reveal, rev = false }: { x: number; y: number; w?: number; h?: number; delay: number; dur: number; reveal?: string; rev?: boolean }) {
  const t = 2.09;
  const horizontal = h === 0;
  const box = horizontal
    ? { left: u(x), top: u(y - t / 2), width: u(w), height: u(t) }
    : { left: u(x - t / 2), top: u(y), width: u(t), height: u(h) };
  return (
    <span
      aria-hidden
      data-reveal={reveal}
      className={`absolute ${horizontal ? `q-draw-x${rev ? " q-rev" : ""}` : "q-draw-y"}`}
      style={{ ...box, background: panelText, "--d": `${delay}ms`, "--dur": `${dur}ms` } as React.CSSProperties}
    />
  );
}

/*
 * Load choreography: the Q mark draws itself and "Que, play perfect." rises; the instruments rise
 * out of the ground left to right; "Hi, We are your cue!" rises; then beside the music stand the
 * left text rises word by word and its line is drawn out from the stand, then down toward the
 * iPad; the right line is drawn out from the stand and down, and the right text rises. The two
 * captions at the iPad follow its video (see ipadCues).
 */
const queCopy = ["Que,", "play", "perfect."] as const;
const helloCopy = ["Hi, We are your cue!"] as const;
const leftCopy = ["The new sheet system,", "for tablets & Ipads"] as const;
// exactly as in Figma (incl. the spelling "togerther"); wraps inside its 273px box
const rightCopy = ["The New tech. connecting", "all players togerther in one live system"] as const;
/*
 * Each group starts when it scrolls into view (data-reveal + RevealOnView); the delays below are
 * counted from that moment. Groups already on screen when the page opens start right away.
 */
const soundCopy = ["Sound to sheet tech,", "counting becomes easy"] as const;
const editCopy = ["Edit mode"] as const;
/*
 * The captions at the iPad follow its recording (public/video/ipad-demo-3.mp4, 2× speed): "Sound to
 * sheet tech…" from the moment the 1 2 3 4 count-in starts (the very start of the video), "Edit
 * mode" only while the video shows edit mode (the colour palette is open, 3.75 s – 21 s).
 */
const ipadCues: Cue[] = [
  { id: "sound", from: 0 },
  { id: "edit", from: 3.75, to: 21 },
];
const ipadCuesMobile: Cue[] = [
  { id: "m-sound", from: 0 },
  { id: "m-edit", from: 3.75, to: 21 },
];
const clientsCopy = ["Our Clients"] as const;
const T = {
  // group "head"
  logo: 150,
  que: qMarkEnd(150) - 100,
  // group "icons"
  icons: 500,
  iconStep: 70,
  iconsBack: 80, // scrolling back up to them: one after another in reverse order (right to left)
  iconOutStep: 45, // scrolling down past them: they go up one by one, left to right
  // group "hello"
  hello: 1200,
  // group "stand"
  left: 200,
  leftLine: 850,
  rightLine: 1250,
  right: 1650,
  leftDown: 1270, // the long line from the left text down toward the iPad
  rightDown: 1670, // the long line from the right text down toward the iPad
  // the captions at the iPad (driven by its video): delay of the first word
  ipadText: 100,
  // group "clients": "Our Clients" rises; then each logo row rises as one (groups "logos-1", "logos-2")
  clients: 150,
};

function QueMark({ className = "", style }: { className?: string; style?: React.CSSProperties }) {
  return (
    <p data-reveal="head" className={`leading-[1.2] ${className}`} style={{ color: "#fff8f8", ...style }}>
      <RiseText lines={queCopy} start={T.que} step={120} />
    </p>
  );
}

/**
 * The orchestra screen recording behind everything (Figma "Screen Recording … 1" in NEW Q3):
 * cropped like the frame, Figma's layer blur baked in, played start to end and looped, muted.
 * It is fixed to the viewport, so the page scrolls over it.
 */
function Background() {
  return (
    <video
      src={asset("/video/orchestra.mp4")}
      poster={asset("/video/orchestra-poster.webp")}
      autoPlay
      muted
      loop
      playsInline
      preload="auto"
      aria-hidden
      className="fixed inset-0 h-svh w-screen max-w-none object-cover object-top"
    />
  );
}

/**
 * The four sections the tabs scroll to, at the bottom of the red panel (inside its scroll area).
 * Empty in Figma so far. The last one is at least a screen tall so every tab can bring its
 * section to the top. `prefix` keeps the ids unique between the desktop and mobile layouts.
 */
function Sections({ prefix = "" }: { prefix?: string }) {
  return (
    <div className="pb-16 md:pb-[calc(var(--u)*200)]">
      {navItems.map((item, i) => (
        <section
          key={item.id}
          id={`${prefix}${item.id}`}
          aria-labelledby={`${prefix}${item.id}-title`}
          style={i === navItems.length - 1 ? { minHeight: "100svh" } : undefined}
          className="scroll-mt-4 py-14 md:min-h-[calc(var(--u)*480)] md:scroll-mt-[calc(var(--u)*40)]"
        >
          <h2 id={`${prefix}${item.id}-title`} className="sr-only">
            {item.label}
          </h2>
        </section>
      ))}
    </div>
  );
}

export default function Home() {
  return (
    <>
      <RevealOnView />
      <Background />

      <PanelWheel />

      {/* Desktop: a fixed frame (video, Q, tabs stay put); only the red panel scrolls */}
      <main className="fixed inset-0 hidden overflow-hidden md:block">
        {/* the Figma frame, scaled to fit the screen and centred (see --u / --ox in globals.css) */}
        <div className="absolute inset-y-0" style={{ left: "var(--ox)", width: u(1728) }}>
        <QMarkDraw
          start={T.logo}
          reveal="head"
          className="q-frame-lift absolute max-w-none"
          style={{ left: u(131), top: u(207), width: u(81), height: u(86.65) }}
        />
        <QueMark className="q-frame-lift absolute" style={{ left: u(205), top: u(219), width: u(75), fontSize: u(14.78) }} />

        {/* Figma "Frame 122": Contact, Our team, Careers, Download now — 38px tall row at (1073, 253) */}
        <div className="q-frame-lift absolute flex items-end" style={{ left: u(1073), top: u(253), height: u(38) }}>
          <SiteNav />
        </div>

        <h1 className="sr-only">Q, play perfect. The new sheet system for tablets and iPads.</h1>

        {/* Once the panel is scrolled, the frame (panel top, Q, tabs) lifts just enough for the
            iPad to fit inside the panel; back at the top it returns (PanelWheel, globals.css). */}
        {/* The red panel: the only part that scrolls. Inside it, the content keeps its NEW Q3
            artboard coordinates (the inner layer is shifted back by the panel's position). */}
        <div
          data-reveal-root
          tabIndex={0}
          aria-label="Q"
          className="q-panel-scroll absolute overflow-y-auto overflow-x-hidden outline-none"
          style={{ left: u(PANEL.x), top: `calc(${u(PANEL.y)} - var(--q-lift-now, 0px))`, width: u(PANEL.w), bottom: 0, background: panelBg }}
        >
          <div className="relative" style={{ height: u(HERO_H - PANEL.y) }}>
            <div className="absolute" style={{ left: u(-PANEL.x), top: u(-PANEL.y), width: u(1728), height: u(HERO_H) }}>

        {lineUp.map(([file, label, x, y, w, h], i) => (
          <span key={i} data-reveal="icons" data-reveal-top="14%" className="q-ground absolute" style={{ left: u(x), top: u(y), width: u(w), height: u(h) }}>
            <img
              src={asset(`/icons/${file}.svg`)}
              alt={label}
              width={Math.ceil(w)}
              height={Math.ceil(h)}
              className="q-from-ground block size-full max-w-none"
              style={{ "--d": `${T.icons + T.iconStep * i}ms`, "--dr": `${T.iconsBack + T.iconStep * (lineUp.length - 1 - i)}ms`, "--dx": `${T.iconOutStep * i}ms` } as React.CSSProperties}
            />
          </span>
        ))}

        <p
          data-reveal="hello"
          className="absolute whitespace-nowrap font-medium italic leading-[1.167]"
          style={{ left: u(287), top: u(493), fontSize: u(130.26), color: panelText }}
        >
          <RiseText lines={helloCopy} start={T.hello} step={110} />
        </p>

        <img
          src={asset("/photo/music-stand-tablet.webp")}
          alt="A music stand holding a tablet that shows sheet music"
          width={539}
          height={808}
          className="absolute max-w-none"
          style={{ left: u(628), top: u(809), width: u(450.49), height: u(675.74) }}
        />

        <p
          data-reveal="stand"
          className="absolute whitespace-nowrap leading-[1.15]"
          style={{ left: u(434.4), top: u(975.4), fontSize: u(20), color: panelText }}
        >
          <RiseText lines={leftCopy} start={T.left} />
        </p>
        {/* Left connector (Figma Vector 109 + 116): out from the stand under the text, down, then
            right into the iPad */}
        <Rule reveal="stand" rev x={435} y={1034.5} w={293} delay={T.leftLine} dur={420} />
        <Rule reveal="stand" x={436} y={1034.5} h={1159.5} delay={T.leftDown} dur={1500} />
        <Rule reveal="stand" x={436} y={2194} w={141} delay={T.leftDown + 1500} dur={220} />

        {/* Right connector (Figma Vector 114 + 115): out from the stand, down the right side,
            then left into the iPad; the text sits under its top line */}
        <Rule reveal="stand" x={1001} y={1035} w={294} delay={T.rightLine} dur={420} />
        <Rule reveal="stand" x={1294} y={1035} h={839} delay={T.rightDown} dur={1100} />
        <Rule reveal="stand" rev x={1176} y={1874} w={119} delay={T.rightDown + 1100} dur={200} />
        <p
          data-reveal="stand"
          className="absolute leading-[1.15] tracking-[-0.02em]"
          style={{ left: u(1021), top: u(1051), width: u(273), fontSize: u(20), color: panelText }}
        >
          <RiseText lines={rightCopy} start={T.right} step={70} />
        </p>

        {/* iPad playing the recorded Q player (replaces the mockup template "image 7"); it drives
            the two captions below (ipadCues) */}
        <IPadDemo cues={ipadCues} className="absolute" style={{ left: u(577), top: u(1757), width: u(602) }} />

        <p
          data-reveal="cue"
          data-cue="sound"
          className="absolute whitespace-nowrap leading-[1.15] text-white"
          style={{ left: u(329), top: u(2204), fontSize: u(20) }}
        >
          <RiseText lines={soundCopy} start={T.ipadText} />
        </p>
        <p
          data-reveal="cue"
          data-cue="edit"
          className="absolute whitespace-nowrap leading-[1.15] text-white"
          style={{ left: u(1199), top: u(1880), fontSize: u(20) }}
        >
          <RiseText lines={editCopy} start={T.ipadText} />
        </p>

        {/* Our Clients (Figma Frame 125) and one centered logo slot that switches between the
            two rows (Frame 126 / 127); each row's logos rise and sink together */}
        <h2
          data-reveal="clients"
          className="absolute whitespace-nowrap font-medium italic leading-[1.15]"
          style={{ left: u(447.5), top: u(3204), fontSize: u(26), color: panelText }}
        >
          <RiseText lines={clientsCopy} start={T.clients} />
        </h2>
        <LogoSwitcher group="logos" unit="var(--u)" className="absolute" style={{ left: u(PANEL.x), top: u(3315), width: u(PANEL.w) }} />
        <p className="absolute text-center leading-snug opacity-60" style={{ left: u(PANEL.x), top: u(3465), width: u(PANEL.w), fontSize: u(13), color: panelText }}>
          {CLIENTS_NOTE}
        </p>
            </div>
          </div>
          <Sections />
        </div>
        </div>
      </main>

      {/* Mobile: the same fixed frame; header on top, the red panel scrolls below it */}
      <main className="fixed inset-0 flex flex-col overflow-hidden md:hidden">
        <div className="relative flex shrink-0 items-start justify-between px-4 pt-5">
          <div className="flex items-start gap-2">
            <QMarkDraw start={T.logo} reveal="head" className="h-auto w-12 shrink-0" />
            <QueMark className="pt-1 text-xs" />
          </div>
        </div>
        <SiteNav prefix="m-" className="relative mt-2 shrink-0 px-2" />
        <div
          data-reveal-root
          className="q-panel-scroll relative mx-3 mt-3 min-h-0 flex-1 overflow-y-auto overflow-x-hidden"
          style={{ background: panelBg, color: panelText }}
        >
        <div className="flex flex-col gap-8 px-5 pt-8">
          <div className="-mx-5 flex items-end gap-4 overflow-x-auto px-5 pb-2">
            {lineUp.map(([file, label, , , w, h], i) => (
              <span key={i} data-reveal="icons" className="q-ground shrink-0" style={{ width: w * 0.7, height: h * 0.7 }}>
                <img
                  src={asset(`/icons/${file}.svg`)}
                  alt={label}
                  width={Math.ceil(w)}
                  height={Math.ceil(h)}
                  className="q-from-ground block size-full"
                  style={{ "--d": `${T.icons + T.iconStep * i}ms`, "--dr": `${T.iconsBack + T.iconStep * (lineUp.length - 1 - i)}ms`, "--dx": `${T.iconOutStep * i}ms` } as React.CSSProperties}
                />
              </span>
            ))}
          </div>
          <p data-reveal="hello" className="text-5xl font-medium italic leading-[1.167]">
            <RiseText lines={helloCopy} start={T.hello} step={110} />
          </p>
          <p data-reveal="m-left" className="text-lg leading-[1.15]">
            <RiseText lines={leftCopy} start={150} />
          </p>
          <img
            src={asset("/photo/music-stand-tablet.webp")}
            alt="A music stand holding a tablet that shows sheet music"
            width={539}
            height={808}
            className="mx-auto h-auto w-4/5 max-w-sm"
          />
          <p data-reveal="m-right" className="text-lg leading-[1.15] tracking-[-0.02em]">
            <RiseText lines={rightCopy} start={150} step={60} />
          </p>
          <p data-reveal="cue" data-cue="m-sound" className="text-lg leading-[1.15] text-white">
            <RiseText lines={soundCopy} start={T.ipadText} />
          </p>
          <IPadDemo cues={ipadCuesMobile} className="mx-auto w-full max-w-sm" />
          <p data-reveal="cue" data-cue="m-edit" className="text-lg leading-[1.15] text-white">
            <RiseText lines={editCopy} start={T.ipadText} />
          </p>
          <h2 data-reveal="m-clients" className="mt-8 text-2xl font-medium italic leading-[1.15]">
            <RiseText lines={clientsCopy} start={150} />
          </h2>
          <LogoSwitcher group="m-logos" unit="0.3px" />
          <p className="text-xs leading-snug opacity-60">{CLIENTS_NOTE}</p>
        </div>
          <Sections prefix="m-" />
        </div>
      </main>
    </>
  );
}
