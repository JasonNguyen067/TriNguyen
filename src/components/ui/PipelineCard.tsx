import type { PipelineEntry } from "@/types/pipeline";

type PipelineCardProps = {
  entry: PipelineEntry;
  /** days until `due` — negative once past, null when nothing is scheduled */
  daysLeft: number | null;
};

function DueBadge({ daysLeft }: { daysLeft: number }) {
  const overdue = daysLeft < 0;
  const urgent = daysLeft >= 0 && daysLeft <= 2;
  const tone = overdue
    ? "border-red-500/40 text-red-400"
    : urgent
      ? "border-orange-500/50 text-orange-400"
      : "border-border text-foreground/45";

  const label = overdue
    ? `${Math.abs(daysLeft)}d overdue`
    : daysLeft === 0
      ? "due today"
      : `${daysLeft}d left`;

  return (
    <span className={`rounded-full border px-2.5 py-1 text-[10px] uppercase tracking-wider ${tone}`}>
      {label}
    </span>
  );
}

export default function PipelineCard({ entry, daysLeft }: PipelineCardProps) {
  return (
    <article className="rounded-xl border border-border bg-background p-5 transition-colors hover:bg-background-elevated">
      <div className="mb-3 flex items-start justify-between gap-3">
        <div>
          <h3 className="font-heading text-xl text-foreground">{entry.company}</h3>
          <p className="mt-0.5 text-xs text-foreground/70">{entry.role}</p>
        </div>
        {daysLeft !== null && <DueBadge daysLeft={daysLeft} />}
      </div>

      {entry.notes && (
        <p className="border-l border-orange-500/40 pl-4 text-xs leading-relaxed text-foreground/45">
          {entry.notes}
        </p>
      )}

      <p className="mt-4 text-[10px] uppercase tracking-wider text-foreground/30">
        updated {entry.updated}
      </p>
    </article>
  );
}
