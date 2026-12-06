import type { Metadata } from "next";
import CourseListCard from "@/components/ui/CourseListCard";
import type { Quarter } from "@/types/plan";
import { getSchoolPlan } from "@/lib/plan";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

// read the gitignored data file on every request, never at build time
export const dynamic = "force-dynamic";

/** "co-op · 4 upper divs" — the tally shows only when a quarter has one */
function quarterEyebrow({ status, upperDivs }: Quarter) {
  const total = upperDivs ? upperDivs.cs + upperDivs.in4matx : 0;
  if (total === 0) return status;
  return `${status} · ${total} upper div${total === 1 ? "" : "s"}`;
}

export default function SchoolPlanPage() {
  const { quarters, upperDivsDone, coursesLeft, reminders } = getSchoolPlan();

  return (
    <main className="pt-24">
      <section className="px-6 pb-16 pt-24 lg:px-12">
        <span className="mb-1 block text-xs text-orange-400">private</span>
        <h1 className="mb-3 font-heading text-5xl text-foreground">
          Course / School Plans
        </h1>
        <p className="mb-16 max-w-xl text-sm leading-relaxed text-foreground/45">
          classes, quarter by quarter.
        </p>

        <div role="list" className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {quarters.map((quarter) => (
            <CourseListCard
              key={quarter.id}
              eyebrow={quarterEyebrow(quarter)}
              title={quarter.term}
              courses={quarter.courses}
            />
          ))}
        </div>
      </section>

      <section className="px-6 pb-24 lg:px-12">
        <h2 className="mb-8 text-[11px] uppercase tracking-wider text-foreground/45">
          Requirements
        </h2>

        <div role="list" className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          <CourseListCard
            eyebrow="done"
            title={upperDivsDone.title}
            note={upperDivsDone.note}
            count={upperDivsDone.count}
            courses={upperDivsDone.courses}
          />
          {coursesLeft.map((group) => (
            <CourseListCard
              key={group.id}
              eyebrow="left"
              title={group.title}
              note={group.note}
              count={group.count}
              courses={group.courses}
            />
          ))}
        </div>
      </section>

      <section className="px-6 pb-24 lg:px-12">
        <h2 className="mb-8 text-[11px] uppercase tracking-wider text-foreground/45">
          Reminders
        </h2>

        <div role="list" className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {reminders.map((reminder) => (
            <CourseListCard
              key={reminder.id}
              eyebrow="reminder"
              title={reminder.title}
              note={reminder.note}
              count={reminder.count}
              courses={reminder.courses}
            />
          ))}
        </div>
      </section>
    </main>
  );
}
