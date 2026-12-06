import type { Metadata } from "next";
import PlanSectionGrid from "@/components/ui/PlanSectionGrid";
import { getSideHustleSections } from "@/lib/sideHustle";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

// read the gitignored data file on every request, never at build time
export const dynamic = "force-dynamic";

export default function SideHustlePlanPage() {
  const sideHustleSections = getSideHustleSections();

  return (
    <main className="pt-24">
      <section className="px-6 pb-24 pt-24 lg:px-12">
        <span className="mb-1 block text-xs text-orange-400">private</span>
        <h1 className="mb-3 font-heading text-5xl text-foreground">
          Side Hustle / Skills Plans
        </h1>
        <p className="mb-16 max-w-xl text-sm leading-relaxed text-foreground/45">
          what i&apos;m building on the side and the skills it takes.
        </p>

        {sideHustleSections.map((section) => (
          <PlanSectionGrid
            key={section.id}
            section={section}
            eyebrow={section.id}
            showCount={false}
          />
        ))}
      </section>
    </main>
  );
}
