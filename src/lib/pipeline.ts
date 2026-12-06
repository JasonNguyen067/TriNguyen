import { readFileSync } from "node:fs";
import path from "node:path";
import type { PipelineEntry, PipelineStage } from "@/types/pipeline";

/**
 * Read at request time from a gitignored file, so the real data never enters
 * the repo and never reaches a deploy. Missing file — which is the normal case
 * anywhere but this laptop — is an empty board, not a crash.
 */
const DATA_PATH = path.join(process.cwd(), "data", "pipeline.local.json");

export function getPipeline(): PipelineEntry[] {
  try {
    return JSON.parse(readFileSync(DATA_PATH, "utf8")) as PipelineEntry[];
  } catch {
    return [];
  }
}

/** the order the board reads in — live stages first, closed ones last */
export const stageOrder: PipelineStage[] = [
  "offer",
  "onsite",
  "phone screen",
  "oa",
  "applied",
  "rejected",
];

export function groupByStage(
  entries: PipelineEntry[],
): { stage: PipelineStage; entries: PipelineEntry[] }[] {
  return stageOrder
    .map((stage) => ({
      stage,
      entries: entries.filter((entry) => entry.stage === stage),
    }))
    .filter((group) => group.entries.length > 0);
}

/** days until `due` — negative once it's past. null when nothing is scheduled */
export function daysUntil(due: string | undefined, today: Date): number | null {
  if (!due) return null;
  const target = new Date(due + "T00:00:00Z").getTime();
  const now = Date.UTC(
    today.getUTCFullYear(),
    today.getUTCMonth(),
    today.getUTCDate(),
  );
  return Math.round((target - now) / 86_400_000);
}
