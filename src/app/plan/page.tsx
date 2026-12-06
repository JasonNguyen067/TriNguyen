import type { Metadata } from "next";
import CourseListCard from "@/components/ui/CourseListCard";
import { coursesLeft, quarters } from "@/lib/plan";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

export default function PlanPage() {
  return (
    <main className="pt-24">
      <section className="px-6 pb-16 pt-24 lg:px-12">
        <span className="mb-1 block text-xs text-orange-400">private</span>
        <h1 className="mb-3 font-heading text-5xl text-foreground">Plan</h1>
        <p className="mb-16 max-w-xl text-sm leading-relaxed text-foreground/45">
          classes, quarter by quarter.
        </p>

        <div role="list" className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {quarters.map((quarter) => (
            <CourseListCard
              key={quarter.id}
              eyebrow={quarter.status}
              title={quarter.term}
              courses={quarter.courses}
            />
          ))}
        </div>
      </section>

      <section className="px-6 pb-24 lg:px-12">
        <h2 className="mb-8 text-[11px] uppercase tracking-wider text-foreground/45">
          Courses Left
        </h2>

        <div role="list" className="grid gap-4 md:grid-cols-2">
          {coursesLeft.map((group) => (
            <CourseListCard
              key={group.id}
              eyebrow="left"
              title={group.title}
              note={group.note}
              courses={group.courses}
            />
          ))}
        </div>
      </section>
    </main>
  );
}
