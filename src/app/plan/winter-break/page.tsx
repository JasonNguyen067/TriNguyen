import type { Metadata } from "next";
import CourseListCard from "@/components/ui/CourseListCard";
import { getWinterBreakGoals } from "@/lib/winterBreak";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

// read the gitignored data file on every request, never at build time
export const dynamic = "force-dynamic";

export default function WinterBreakPlanPage() {
  const goals = getWinterBreakGoals();

  return (
    <main className="pt-24">
      <section className="px-6 pb-24 pt-24 lg:px-12">
        <span className="mb-1 block text-xs text-orange-400">private</span>
        <h1 className="mb-3 font-heading text-5xl text-foreground">
          Winter Break Goals
        </h1>
        <p className="mb-16 max-w-xl text-sm leading-relaxed text-foreground/45">
          what i&apos;m getting done before winter quarter.
        </p>

        <div role="list" className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {goals.map((goal) => (
            <CourseListCard
              key={goal.id}
              eyebrow="winter break"
              title={goal.title}
              note={goal.note}
              courses={goal.courses}
            />
          ))}
        </div>
      </section>
    </main>
  );
}
