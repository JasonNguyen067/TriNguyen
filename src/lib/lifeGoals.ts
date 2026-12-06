import { readLocalJson } from "@/lib/localData";
import type { CourseGroup } from "@/types/plan";

/** the long-term goals behind /plan/life, from data/life.local.json */
export function getLifeGoals(): CourseGroup[] {
  return readLocalJson<CourseGroup[]>("life", []);
}
