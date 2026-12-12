import { readLocalJson } from "@/lib/localData";
import type { CourseGroup } from "@/types/plan";

/** winter break goals, from data/winter-break.local.json */
export function getWinterBreakGoals(): CourseGroup[] {
  return readLocalJson<CourseGroup[]>("winter-break", []);
}
