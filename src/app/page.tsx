/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { asset } from "@/lib/asset";
import { SpreadIconsArtboard, SpreadIconsRow } from "@/components/SpreadIcons";
import { SiteNav } from "@/components/SiteNav";

/** "Skip to Demo" — Brygada at rest; on hover it switches to Doto (Figma 39:1240 → 39:1242). */
function SkipToDemo({ className = "" }: { className?: string }) {
  return (
    <Link href="/demo" className={`group inline-grid leading-normal ${className}`}>
      <span className="col-start-1 row-start-1 group-hover:invisible group-focus-visible:invisible">Skip to Demo</span>
      <span aria-hidden className="invisible col-start-1 row-start-1 font-doto group-hover:visible group-focus-visible:visible">
        Skip to Demo
      </span>
    </Link>
  );
}

const u = (n: number) => `calc(var(--u) * ${n})`;

/**
 * Landing page — Figma file q-site, frame "MacBook Pro 16" - 1" (1728 wide, black).
 * Desktop (md+): every element keeps its artboard position, scaled by --u (1 design px = 100vw / 1728).
 * The side instruments change from spread to spread (frames - 1, - 6, - 7).
 * Mobile: the same content stacked.
 */
export default function Home() {
  return (
    <>
      {/* Desktop artboard */}
      <main className="relative hidden aspect-[1728/1720] w-full overflow-hidden md:block">
        <div className="absolute" style={{ left: u(707), top: u(42) }}>
          <SiteNav />
        </div>
        <img
          src={asset("/brand/q-logo.svg")}
          alt="Q"
          width={392}
          height={419}
          className="absolute max-w-none"
          style={{ left: u(668), top: u(195), width: u(392), height: u(419) }}
        />
        <h1
          className="absolute font-normal leading-normal"
          style={{ left: u(598), top: u(656), width: u(533), fontSize: u(36) }}
        >
          <span className="sr-only">Q </span>is the future of the orchestras.
        </h1>
        <div className="absolute" style={{ left: u(289), top: u(830) }}>
          <SkipToDemo className="p-[calc(var(--u)*10)] text-[calc(var(--u)*26)]" />
        </div>
        <img
          src={asset("/photo/music-stand.jpg")}
          alt="A music stand holding an iPad that shows a Q score"
          width={1078}
          height={1616}
          className="absolute max-w-none object-cover"
          style={{ left: u(598), top: u(830), width: u(539), height: u(808) }}
        />
        <SpreadIconsArtboard />
      </main>

      {/* Mobile */}
      <main className="flex min-h-svh flex-col items-center gap-10 px-6 py-6 md:hidden">
        <SiteNav />
        <img src={asset("/brand/q-logo.svg")} alt="Q" width={392} height={419} className="mt-4 h-auto w-48" />
        <h1 className="text-center text-2xl leading-snug font-normal">
          <span className="sr-only">Q </span>is the future of the orchestras.
        </h1>
        <SkipToDemo className="text-xl" />
        <div className="w-full">
          <SpreadIconsRow />
        </div>
        <img
          src={asset("/photo/music-stand.jpg")}
          alt="A music stand holding an iPad that shows a Q score"
          width={1078}
          height={1616}
          className="h-auto w-full max-w-sm"
        />
      </main>
    </>
  );
}
