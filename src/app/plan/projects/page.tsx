import type { Metadata } from "next";
import PlanSectionGrid from "@/components/ui/PlanSectionGrid";
import { getProjectSections } from "@/lib/projectPlans";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

// read the gitignored data file on every request, never at build time
export const dynamic = "force-dynamic";

export default function ProjectPlanPage() {
  const projectSections = getProjectSections();

  return (
    <main className="pt-24">
      <section className="px-6 pb-24 pt-24 lg:px-12">
        <span className="mb-1 block text-xs text-orange-400">private</span>
        <h1 className="mb-3 font-heading text-5xl text-foreground">
          Project Plans
        </h1>
        <p className="mb-16 max-w-xl text-sm leading-relaxed text-foreground/45">
          what i&apos;m building now, what&apos;s next, and where my time goes.
        </p>

        {projectSections.map((section) => (
          <PlanSectionGrid
            key={section.id}
            section={section}
            eyebrow={section.id}
          />
        ))}
      </section>
    </main>
  );
}
