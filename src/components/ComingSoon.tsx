import Link from "next/link";
import { SiteNav } from "@/components/SiteNav";

/** Temporary screen for routes whose Figma design isn't ready yet. */
export function ComingSoon({ title }: { title: string }) {
  return (
    <main className="flex min-h-svh flex-col gap-16 px-6 py-6 md:px-16 md:py-16">
      <div className="flex items-center justify-between">
        <Link href="/" className="text-2xl font-bold">Q</Link>
        <SiteNav />
      </div>
      <h1 className="text-4xl">{title}</h1>
      <p className="text-lg">This screen is coming soon.</p>
    </main>
  );
}
