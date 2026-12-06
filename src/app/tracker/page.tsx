import type { Metadata } from "next";
import PipelineBoard from "@/components/sections/PipelineBoard";
import { getPipeline } from "@/lib/pipeline";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

// read the file on every request, never at build time
export const dynamic = "force-dynamic";

export default function TrackerPage() {
  const entries = getPipeline();

  return (
    <main className="pt-24">
      <section className="px-6 pb-24 pt-24 lg:px-12">
        <span className="mb-1 block text-xs text-orange-400">private</span>
        <h1 className="mb-3 font-heading text-5xl text-foreground">Tracker</h1>
        <p className="mb-16 max-w-xl text-sm leading-relaxed text-foreground/45">
          where everything stands.
        </p>

        <PipelineBoard entries={entries} today={new Date()} />
      </section>
    </main>
  );
}
