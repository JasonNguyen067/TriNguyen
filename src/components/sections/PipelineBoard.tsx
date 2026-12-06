import PipelineCard from "@/components/ui/PipelineCard";
import SectionHeader from "@/components/ui/SectionHeader";
import { formatIndex } from "@/lib/format";
import { daysUntil, groupByStage } from "@/lib/pipeline";
import type { PipelineEntry } from "@/types/pipeline";

type PipelineBoardProps = {
  entries: PipelineEntry[];
  /** passed in so the server renders every card against one consistent date */
  today: Date;
};

export default function PipelineBoard({ entries, today }: PipelineBoardProps) {
  const groups = groupByStage(entries);

  if (groups.length === 0) {
    return (
      <p className="max-w-xl text-sm leading-relaxed text-foreground/45">
        nothing here yet. add entries to{" "}
        <code className="text-orange-400">data/pipeline.local.json</code> — copy
        the shape from <code className="text-orange-400">pipeline.example.json</code>{" "}
        next to it. that file is gitignored, so it stays on this machine.
      </p>
    );
  }

  return (
    <div className="space-y-16">
      {groups.map((group, index) => (
        <section key={group.stage}>
          <SectionHeader
            number={formatIndex(index + 1)}
            title={group.stage}
            blurb={`${group.entries.length}`}
            size="compact"
          />

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {group.entries.map((entry) => (
              <PipelineCard
                key={entry.id}
                entry={entry}
                daysLeft={daysUntil(entry.due, today)}
              />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
