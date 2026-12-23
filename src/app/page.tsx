/* eslint-disable @next/next/no-img-element */
import { asset } from "@/lib/asset";
import { SiteNav, navItems } from "@/components/SiteNav";
import { RiseText } from "@/components/RiseText";
import { QMarkDraw, qMarkEnd, QMarkStatic } from "@/components/QMarkDraw";
import { RevealOnView } from "@/components/RevealOnView";
import { TeamList } from "@/components/TeamList";
import { teamMembers } from "@/components/teamData";
import { ContactForm } from "@/components/ContactForm";
import { StandScreen, type Cue } from "@/components/StandScreen";
import { PlayerPrototype } from "@/components/PlayerPrototype";
import { LogoSwitcher } from "@/components/LogoSwitcher";
import { PanelWheel } from "@/components/PanelWheel";

/**
 * The whole site is this one page — Figma file q-site, frame "NEW Q3" (1728 wide).
 * A fixed orchestra video background; a dark wine panel runs down the page holding the line-up of
 * instruments, "We are Q, your cue", the music stand with its two callouts, lines running down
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

const panelBg = "#140104"; // Figma NEW Q panel fill
/** Shown under the logos: Q is a concept brand, so the orchestras are not real clients. */
const CLIENTS_NOTE =
  "Student concept project. Orchestra logos are shown for illustration only; these orchestras are not clients of, or affiliated with, Q.";
const panelText = "#f0e6e6";
const PANEL = { x: 142, y: 299, w: 1444.69 };
const HERO_H = 5430; // the Figma panel: 299 + 5131; the remaining section follows inside the panel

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
 * out of the ground left to right; "We are Q, your cue" rises; then beside the music stand the
 * left text rises word by word and its line is drawn out from the stand, then down toward the
 * iPad; the right line is drawn out from the stand and down, and the right text rises. The two
 * captions at the iPad follow its video (see ipadCues).
 */
const queCopy = ["Que,", "play", "perfect."] as const;
// The heading (Figma: "We are" + the Q mark + a comma + "your cue" + two bars)
const helloWeAre = ["We are"] as const;
const helloYourCue = ["your cue"] as const;
const leftCopy = ["The new sheet system,", "for tablets & Ipads"] as const;
// two lines, so it starts clear of the stand's desk (its edge is at x ≈ 1049) and still ends before the corner (1294)
const rightCopy = ["The live orchestra", "sheet system"] as const;
/*
 * Each group starts when it scrolls into view (data-reveal + RevealOnView); the delays below are
 * counted from that moment. Groups already on screen when the page opens start right away.
 */
const soundCopy = ["Shows conductor\u2019s", "count, live on sheet"] as const;
const editCopy = ["Edit easily"] as const;
/*
 * The captions at the iPad follow its recording (public/video/ipad-demo-9.mp4): "Shows conductor’s
 * count…" from the moment the 1 2 3 4 count starts (20 s), "Edit easily"
 * only while the video shows edit mode (the colour palette is open, 24 s – 28 s).
 */
const ipadCues: Cue[] = [
  { id: "sound", from: 20 },
  { id: "edit", from: 24, to: 28 },
];
const ipadCuesMobile: Cue[] = [
  { id: "m-sound", from: 20 },
  { id: "m-edit", from: 24, to: 28 },
];
const clientsCopy = ["Our Clients"] as const;
// Figma NEW Q3: the team list (Frame 130) and the careers line, Brygada Medium 26
const teamCopy = ["Our team"] as const;
const team = teamMembers.map((m) => m.name);
const careersCopy = ["No open positions at the moment. Still wanna chat? leave a messege ASAP :)"] as const;
/** Sections that already have content in the design; the tabs scroll to them where they are. */
const placedSections = ["our-team", "careers", "features"];
const T = {
  // group "head"
  logo: 150,
  que: qMarkEnd(150) - 100,
  // group "icons"
  icons: 500,
  iconStep: 70,
  iconsBack: 80, // scrolling back up to them: one after another in reverse order (right to left)
  iconOutStep: 45, // scrolling down past them: they go up one by one, left to right
  // group "hello": the heading rises from the ground piece by piece, left to right:
  // "We are", the big Q (whole, with its curved tail), the comma, "your cue", the bars
  hello: 1200,
  helloQ: 1420,
  helloComma: 1540,
  helloCue: 1620,
  helloBars: 1840,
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

/** The comma after the big Q in the heading (Figma "Frame 128", 109:1237), 31 × 55.7 */
function HelloComma({ className = "", style }: { className?: string; style?: React.CSSProperties }) {
  return (
    <span className={`q-ground block ${className}`} style={style}>
      <svg viewBox="0 0 32 56" fill="none" aria-hidden className="q-from-ground block size-full" style={{ "--d": `${T.helloComma}ms` } as React.CSSProperties}>
        <path
          d="M12.2135 49.3601L18.6626 18.016C14.9839 19.7215 12.3043 20.5743 9.42038 19.3067C6.74079 18.1289 5.67355 14.0059 6.74083 11.8164C7.8081 9.62691 11.4797 8.07394 13.2963 9.1802C15.2492 10.3556 16.3105 11.3039 16.3105 16.1984C19.6032 12.7875 20.8425 9.76519 21.6373 6.33118L25.3255 7.76259L20.3818 28.125L16.3104 48.7783C14.9025 49.0088 14.2118 49.1987 12.2135 49.3831V49.3601Z"
          fill="#F0E6E6"
        />
      </svg>
    </span>
  );
}

/** The large comma mark before the sections (Figma Frames 138 / 139 / 140), 70 × 125.7 */
function SectionMark({ x, y, reveal, delay = 0 }: { x: number; y: number; reveal: string; delay?: number }) {
  return (
    <span data-reveal={reveal} aria-hidden className="q-ground absolute block" style={{ left: u(x), top: u(y), width: u(70), height: u(125.7) }}>
      <svg viewBox="0 0 70 126" fill="none" className="q-from-ground block size-full" style={{ "--d": `${delay}ms` } as React.CSSProperties}>
        <path d="M27.5561 111.377L42.1079 40.6515C33.8072 44.4998 27.761 46.4239 21.2537 43.5637C15.2075 40.9062 12.7993 31.6029 15.2076 26.6625C17.6158 21.7222 25.9003 18.218 29.9994 20.7142C34.406 23.3664 36.8007 25.5061 36.8007 36.5502C44.2303 28.8537 47.0268 22.0342 48.8202 14.2856L57.1423 17.5155L45.9873 63.4614L36.8005 110.064C33.6237 110.584 32.0651 111.012 27.5561 111.429V111.377Z" fill="#F0E6E6" />
      </svg>
    </span>
  );
}

/** The two white bars closing the heading (Figma "|" 113:1245 / 113:1246) */
function HelloBars({ className = "", style }: { className?: string; style?: React.CSSProperties }) {
  return (
    <span aria-hidden className={`q-rise-word font-semibold leading-[1.17] text-white ${className}`} style={style}>
      <span style={{ "--d": `${T.helloBars}ms` } as React.CSSProperties}>|</span>
    </span>
  );
}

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
  const rest = navItems.filter((item) => !placedSections.includes(item.id));
  return (
    <div className="pb-16 md:pb-[calc(var(--u)*200)]">
      {rest.map((item, i) => (
        <section
          key={item.id}
          id={`${prefix}${item.id}`}
          aria-labelledby={`${prefix}${item.id}-title`}
          style={i === rest.length - 1 ? { minHeight: "100svh" } : undefined}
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

        {/* Figma "Frame 122": Our team, Careers, Features, Download now — 38px tall row at (1073, 253) */}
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

        {/* the line-up: two rows (the second 76px lower), the scroll sends them up column by column */}
        {[0, 76].map((dy, row) =>
          lineUp.map(([file, label, x, y, w, h], i) => (
            <span key={`${row}-${i}`} data-reveal="icons" data-col={i} className="q-ground absolute" style={{ left: u(x), top: u(y + dy), width: u(w), height: u(h) }}>
              <img
                src={asset(`/icons/${file}.svg`)}
                alt={row ? "" : label}
                aria-hidden={row ? true : undefined}
                width={Math.ceil(w)}
                height={Math.ceil(h)}
                className="q-from-ground block size-full max-w-none"
                style={{ "--d": `${T.icons + T.iconStep * i + row * 60}ms`, "--dr": `${T.iconsBack + T.iconStep * (lineUp.length - 1 - i)}ms` } as React.CSSProperties}
              />
            </span>
          )),
        )}
        {/* the closing line-up at the bottom of the panel (Figma Group 15: the same row without the last clarinet, 30 right, 4750 down) */}
        {lineUp.filter(([, , x]) => x < 1500).map(([file, , x, y, w, h], i) => (
          <span key={`end-${i}`} data-reveal="end-icons" aria-hidden className="q-ground absolute" style={{ left: u(x + 30), top: u(y + 4750), width: u(w), height: u(h) }}>
            <img src={asset(`/icons/${file}.svg`)} alt="" width={Math.ceil(w)} height={Math.ceil(h)} className="q-from-ground block size-full max-w-none" style={{ "--d": `${T.iconStep * i}ms` } as React.CSSProperties} />
          </span>
        ))}

        {/* Heading (Figma NEW Q3): "We are" · the Q mark · "," · "your cue" · "||" */}
        <div data-reveal="hello" role="heading" aria-level={2} aria-label="We are Q, your cue" className="absolute inset-0">
          <p aria-hidden className="absolute whitespace-nowrap font-medium leading-[1.167]" style={{ left: u(428), top: u(730), fontSize: u(84), color: panelText }}>
            <RiseText lines={helloWeAre} start={T.hello} step={110} />
          </p>
          <span className="q-ground absolute block" style={{ left: u(692), top: u(666), width: u(165.4), height: u(176.9) }}>
            <QMarkStatic className="q-from-ground block size-full max-w-none" style={{ "--d": `${T.helloQ}ms` } as React.CSSProperties} />
          </span>
          <HelloComma className="absolute" style={{ left: u(878), top: u(804), width: u(31), height: u(55.7) }} />
          <p aria-hidden className="absolute whitespace-nowrap font-semibold leading-[1.167]" style={{ left: u(941), top: u(730), fontSize: u(84), color: panelText }}>
            <RiseText lines={helloYourCue} start={T.helloCue} step={110} />
          </p>
          <HelloBars className="absolute" style={{ left: u(1286), top: u(722), fontSize: u(93.9) }} />
          <HelloBars className="absolute" style={{ left: u(1300.5), top: u(722), fontSize: u(93.9) }} />
        </div>

        {/* Features: the tab scrolls to the stand. The recording plays on the stand's tablet and
            drives the two captions (ipadCues) */}
        <div id="features" aria-label="Features" className="absolute scroll-mt-[calc(var(--u)*40)]" style={{ left: u(472), top: u(1053), width: u(734), height: u(1) }} />
        <StandScreen cues={ipadCues} className="absolute" style={{ left: u(472), top: u(1053), width: u(734) }} />

        <p
          data-reveal="stand"
          className="absolute whitespace-nowrap leading-[1.167]"
          style={{ left: u(436.4), top: u(1351.4), fontSize: u(24), color: panelText }}
        >
          <RiseText lines={leftCopy} start={T.left} />
        </p>
        {/* The lines (Figma NEW Q3) come out of the tablet on the stand: the left one from its left edge
            (x 753 here) out under the text, down and right toward the stand's foot; the right one from
            its top-right corner by the pencil (x 950) out, down the side and back left toward "Edit
            easily". They draw from the tablet outward. */}
        <Rule reveal="stand" rev x={435.2} y={1424} w={318} delay={T.leftLine} dur={420} />
        <Rule reveal="stand" x={432} y={1424} h={581} delay={T.leftDown} dur={900} />
        <Rule reveal="stand" x={432} y={2005} w={164} delay={T.leftDown + 900} dur={240} />
        <Rule reveal="stand" x={950} y={1249} w={344} delay={T.rightLine} dur={420} />
        <Rule reveal="stand" x={1294} y={1249} h={700} delay={T.rightDown} dur={900} />
        <Rule reveal="stand" rev x={1154} y={1949} w={140} delay={T.rightDown + 900} dur={240} />
        <p
          data-reveal="stand"
          className="absolute whitespace-nowrap leading-[1.167] tracking-[-0.02em]"
          style={{ left: u(1068), top: u(1180), fontSize: u(24), color: panelText }}
        >
          <RiseText lines={rightCopy} start={T.right} step={70} />
        </p>

        {/* the playable prototype of the player (Figma "new player display3"), where the lines end */}
        <PlayerPrototype className="absolute" style={{ left: u(591.6), top: u(1938.6), width: u(562.6) }} />

        <p
          data-reveal="cue"
          data-cue="sound"
          className="absolute leading-[1.167] tracking-[-0.03em] text-white"
          style={{ left: u(435), top: u(2009), width: u(163), fontSize: u(24) }}
        >
          <RiseText lines={soundCopy} start={T.ipadText} />
        </p>
        <p
          data-reveal="cue"
          data-cue="edit"
          className="absolute whitespace-nowrap leading-[1.167] tracking-[-0.02em] text-white"
          style={{ left: u(1183), top: u(1960), fontSize: u(24) }}
        >
          <RiseText lines={editCopy} start={T.ipadText} />
        </p>

        {/* Our Clients (Figma Frame 125, mark Frame 139) and one logo slot that switches between the
            two rows (Frame 126 / 127), centred on Frame 126; each row's logos rise and sink together */}
        <SectionMark x={362} y={2915} reveal="clients" delay={T.clients} />
        <h2
          data-reveal="clients"
          className="absolute whitespace-nowrap font-medium leading-[1.15]"
          style={{ left: u(434), top: u(2954), fontSize: u(26), color: panelText }}
        >
          <RiseText lines={clientsCopy} start={T.clients + 80} />
        </h2>
        <LogoSwitcher group="logos" unit="var(--u)" className="absolute" style={{ left: u(479), top: u(3057), width: u(905) }} />
        <p className="absolute text-center leading-snug opacity-60" style={{ left: u(479), top: u(3176), width: u(905), fontSize: u(13), color: panelText }}>
          {CLIENTS_NOTE}
        </p>

        {/* Careers (Figma "No open positions…", mark Frame 138) and the form under it (Frames
            132–135, V HOVER ONE PAGER): the tabs Careers scrolls here */}
        <SectionMark x={362} y={3354} reveal="careers" delay={T.clients} />
        <section id="careers" aria-labelledby="careers-title" className="absolute scroll-mt-[calc(var(--u)*60)]" style={{ left: u(435), top: u(3377), width: u(955) }}>
          <h2 id="careers-title" className="sr-only">Careers</h2>
          <p data-reveal="careers" className="whitespace-nowrap leading-[1.154] tracking-[-0.04em]" style={{ fontSize: u(26), color: panelText }}>
            <RiseText lines={careersCopy} start={T.clients + 80} step={45} />
          </p>
        </section>
        <section id="contact" aria-labelledby="contact-title" className="absolute" style={{ left: 0, top: u(3478), width: u(1728) }}>
          <h2 id="contact-title" className="sr-only">Contact</h2>
          <ContactForm />
        </section>

        {/* Our team (mark Frame 140, "Our team", Frame 130 + the big instrument): the tab "Our team"
            scrolls here; the row under the pointer shows that person's instrument */}
        <SectionMark x={362} y={3827} reveal="team" delay={T.clients} />
        <section id="our-team" aria-labelledby="our-team-title" className="absolute scroll-mt-[calc(var(--u)*60)]" style={{ left: u(435), top: u(3866), width: u(506) }}>
          <h2 id="our-team-title" data-reveal="team" className="whitespace-nowrap font-medium leading-[1.154]" style={{ fontSize: u(26), color: panelText }}>
            <RiseText lines={teamCopy} start={T.clients + 80} />
          </h2>
        </section>
        <TeamList color={panelText} />

        {/* the photo (Figma "Gemini_Generated_Image…", 716 × 477) */}
        <div data-reveal="photo" className="q-ground absolute" style={{ left: u(498), top: u(4448), width: u(716), height: u(477) }}>
          <img
            src={asset("/photo/player-on-stand.webp")}
            alt="A violinist playing from the Q player on a tablet on the music stand"
            width={716}
            height={477}
            loading="lazy"
            className="q-from-ground block size-full max-w-none object-cover"
          />
        </div>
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
          <div data-reveal="hello" role="heading" aria-level={2} aria-label="We are Q, your cue" className="flex flex-wrap items-end gap-x-2 text-4xl leading-[1.167]">
            <span aria-hidden className="font-medium"><RiseText lines={helloWeAre} start={T.hello} step={110} /></span>
            <span aria-hidden className="flex items-end">
              <span className="q-ground block h-[2.1em] w-[1.95em]">
                <QMarkStatic className="q-from-ground block size-full" style={{ "--d": `${T.helloQ}ms` } as React.CSSProperties} />
              </span>
              <HelloComma className="mb-[-0.15em] h-[0.66em] w-[0.37em]" />
            </span>
            <span aria-hidden className="font-semibold"><RiseText lines={helloYourCue} start={T.helloCue} step={110} /></span>
            <span aria-hidden className="flex text-[1.12em]"><HelloBars /><HelloBars /></span>
          </div>
          <p data-reveal="m-left" className="text-lg leading-[1.15]">
            <RiseText lines={leftCopy} start={150} />
          </p>
          <div id="m-features" aria-label="Features" className="scroll-mt-4" />
          <StandScreen cues={ipadCuesMobile} className="relative mx-auto w-4/5 max-w-sm" />
          <p data-reveal="m-right" className="text-lg leading-[1.15] tracking-[-0.02em]">
            <RiseText lines={rightCopy} start={150} step={60} />
          </p>
          <p data-reveal="cue" data-cue="m-sound" className="text-lg leading-[1.15] text-white">
            <RiseText lines={soundCopy} start={T.ipadText} />
          </p>
          <p data-reveal="cue" data-cue="m-edit" className="text-lg leading-[1.15] text-white">
            <RiseText lines={editCopy} start={T.ipadText} />
          </p>
          <PlayerPrototype className="relative mx-auto w-full max-w-sm" />
          <h2 data-reveal="m-clients" className="mt-8 text-2xl font-medium leading-[1.15]">
            <RiseText lines={clientsCopy} start={150} />
          </h2>
          <LogoSwitcher group="m-logos" unit="0.3px" />
          <p className="text-xs leading-snug opacity-60">{CLIENTS_NOTE}</p>
          <section id="m-careers" aria-labelledby="m-careers-title" className="mt-8 scroll-mt-4">
            <h2 id="m-careers-title" className="sr-only">Careers</h2>
            <p data-reveal="m-careers" className="text-lg font-medium leading-[1.154]">
              <RiseText lines={careersCopy} start={100} step={45} />
            </p>
          </section>
          <section id="m-contact" aria-labelledby="m-contact-title" className="mt-6 scroll-mt-4">
            <h2 id="m-contact-title" className="sr-only">Contact</h2>
            <ContactForm mobile />
          </section>
          <section id="m-our-team" aria-labelledby="m-our-team-title" className="mt-8 scroll-mt-4">
            <h2 id="m-our-team-title" data-reveal="m-team" className="text-2xl font-medium leading-[1.154]">
              <RiseText lines={teamCopy} start={150} />
            </h2>
            <ul className="mt-6 flex flex-col gap-5">
              {team.map((name, i) => (
                <li key={name} data-reveal={`m-team-${i}`} className="text-base leading-[1.15]">
                  <RiseText lines={[name]} start={100} step={60} />
                </li>
              ))}
            </ul>
          </section>
          <img src={asset("/photo/player-on-stand.webp")} alt="A violinist playing from the Q player on a tablet on the music stand" width={716} height={477} loading="lazy" className="mt-8 h-auto w-full" />
        </div>
          <Sections prefix="m-" />
        </div>
      </main>
    </>
  );
}
