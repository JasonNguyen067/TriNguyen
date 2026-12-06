import CourseListCard from "@/components/ui/CourseListCard";
import type { PlanSection } from "@/types/plan";

type PlanSectionGridProps = {
  section: PlanSection;
  /** small label on every card in the row */
  eyebrow: string;
  showCount?: boolean;
};

/** one titled row of list cards on a plan page */
export default function PlanSectionGrid({
  section,
  eyebrow,
  showCount = true,
}: PlanSectionGridProps) {
  return (
    <div className="mb-16">
      <h2 className="mb-8 text-[11px] uppercase tracking-wider text-foreground/45">
        {section.title}
      </h2>

      <div role="list" className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {section.groups.map((group) => (
          <CourseListCard
            key={group.id}
            eyebrow={eyebrow}
            title={group.title}
            note={group.note}
            courses={group.courses}
            showCount={showCount}
          />
        ))}
      </div>
    </div>
  );
}
