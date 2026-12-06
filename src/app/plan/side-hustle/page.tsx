import type { Metadata } from "next";
import CourseListCard from "@/components/ui/CourseListCard";
import { sideHustleSections } from "@/lib/sideHustle";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

type Section = (typeof sideHustleSections)[number];

function PlanSection({ section }: { section: Section }) {
  return (
    <div className="mb-16">
      <h2 className="mb-8 text-[11px] uppercase tracking-wider text-foreground/45">
        {section.title}
      </h2>

      <div role="list" className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {section.groups.map((group) => (
          <CourseListCard
            key={group.id}
            eyebrow={section.id}
            title={group.title}
            note={group.note}
            courses={group.courses}
            showCount={false}
          />
        ))}
      </div>
    </div>
  );
}

export default function SideHustlePlanPage() {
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
          <PlanSection key={section.id} section={section} />
        ))}
      </section>
    </main>
  );
}
