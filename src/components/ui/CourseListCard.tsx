import Eyebrow from "@/components/ui/Eyebrow";

type CourseListCardProps = {
  /** small orange label above the title — a quarter's status, or a category */
  eyebrow: string;
  title: string;
  courses: string[];
  /** one line under the title on what this list is for */
  note?: string;
  /** overrides the list length, for a number that isn't settled yet */
  count?: string;
  /** false hides the number beside the title */
  showCount?: boolean;
};

export default function CourseListCard({
  eyebrow,
  title,
  courses,
  note,
  count,
  showCount = true,
}: CourseListCardProps) {
  return (
    <article
      role="listitem"
      className="rounded-xl border border-border bg-background p-6"
    >
      <Eyebrow className="mb-2 uppercase tracking-wider">{eyebrow}</Eyebrow>
      <div className="flex items-baseline justify-between gap-4">
        <h3 className="font-heading text-2xl text-foreground">{title}</h3>
        {showCount && (
          <span className="font-heading text-2xl text-orange-400">
            {count ?? courses.length}
          </span>
        )}
      </div>
      {note && <p className="mt-1 text-xs text-foreground/45">{note}</p>}

      {courses.length > 0 ? (
        <ul className="mt-4 space-y-2 text-sm text-foreground/70">
          {courses.map((course) => (
            <li key={course}>{course}</li>
          ))}
        </ul>
      ) : (
        <p className="mt-4 text-xs text-foreground/45">nothing here yet</p>
      )}
    </article>
  );
}
