import { readLocalJson } from "@/lib/localData";
import type { PlanSection } from "@/types/plan";

/** trading, build ideas, and skills, from data/side-hustle.local.json */
export function getSideHustleSections(): PlanSection[] {
  return readLocalJson<PlanSection[]>("side-hustle", []);
}
