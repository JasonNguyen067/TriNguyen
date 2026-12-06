import { readLocalJson } from "@/lib/localData";
import type { PlanSection } from "@/types/plan";

/** what i'm building and the 3 resume tracks, from data/projects.local.json */
export function getProjectSections(): PlanSection[] {
  return readLocalJson<PlanSection[]>("projects", []);
}
