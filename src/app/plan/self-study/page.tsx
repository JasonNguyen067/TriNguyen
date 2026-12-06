import type { Metadata } from "next";
import CourseListCard from "@/components/ui/CourseListCard";
import { getStudyCourses } from "@/lib/selfStudy";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

// read the gitignored data file on every request, never at build time
export const dynamic = "force-dynamic";

export default function SelfStudyPlanPage() {
  const studyCourses = getStudyCourses();

  return (
    <main className="pt-24">
      <section className="px-6 pb-24 pt-24 lg:px-12">
        <span className="mb-1 block text-xs text-orange-400">private</span>
        <h1 className="mb-3 font-heading text-5xl text-foreground">
          Self-Study Courses
        </h1>
        <p className="mb-16 max-w-xl text-sm leading-relaxed text-foreground/45">
          public syllabi to relearn the fundamentals. read the syllabus, do
          every project.
        </p>

        <div role="list" className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {studyCourses.map((course) => (
            <CourseListCard
              key={course.id}
              eyebrow={`${course.school} · ${course.status}`}
              title={`${course.code} ${course.title}`}
              note={course.note}
              courses={course.projects}
              showCount={false}
            />
          ))}
        </div>
      </section>
    </main>
  );
}
