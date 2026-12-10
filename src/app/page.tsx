/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { asset } from "@/lib/asset";
import { InstrumentsArtboard, InstrumentsRow } from "@/components/Instruments";
import { SiteNav } from "@/components/SiteNav";

/**
 * Landing page — Figma frame "MacBook Pro 16" - 1" (1728 × 1117).
 * Desktop (md+): elements keep their artboard positions, scaled to the viewport width
 * via --u (1 design px). Mobile: the same content stacked.
 */
export default function Home() {
  return (
    <>
      {/* Desktop artboard */}
      <main className="relative hidden aspect-[1728/1117] w-full overflow-hidden md:block">
        <img
          src={asset("/brand/q-logo.png")}
          alt="Q"
          width={323}
          height={299}
          className="absolute left-0 top-[calc(var(--u)*25)] h-[calc(var(--u)*299)] w-[calc(var(--u)*323)] max-w-none mix-blend-multiply"
        />
        <h1 className="absolute left-[calc(var(--u)*227.2)] top-[calc(var(--u)*224)] w-[calc(var(--u)*533)] text-[calc(var(--u)*36)] leading-normal font-normal">
          <span className="sr-only">Q </span>is the future of the orchestras.
        </h1>
        <SiteNav className="absolute right-[calc(var(--u)*64)] top-[calc(var(--u)*83)]" />
        <InstrumentsArtboard />
        <Link
          href="/demo"
          className="absolute left-[calc(var(--u)*64)] top-[calc(var(--u)*1047)] text-[calc(var(--u)*26)] leading-normal font-bold underline"
        >
          Skip to demo
        </Link>
      </main>

      {/* Mobile */}
      <main className="flex min-h-svh flex-col gap-10 px-6 py-6 md:hidden">
        <SiteNav className="-mx-2 self-end" />
        <div className="flex items-end gap-3">
          <img
            src={asset("/brand/q-logo.png")}
            alt="Q"
            width={323}
            height={299}
            className="-ml-6 h-auto w-40 mix-blend-multiply"
          />
          <h1 className="pb-4 text-2xl leading-snug font-normal">
            <span className="sr-only">Q </span>is the future of the orchestras.
          </h1>
        </div>
        <InstrumentsRow />
        <Link href="/demo" className="mt-auto text-xl font-bold underline">
          Skip to demo
        </Link>
      </main>
    </>
  );
}
