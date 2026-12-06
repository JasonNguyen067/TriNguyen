import { readLocalJson } from "@/lib/localData";
import type { StudyCourse } from "@/types/plan";

/** public courses to relearn the fundamentals from, from data/self-study.local.json */
export function getStudyCourses(): StudyCourse[] {
  return readLocalJson<StudyCourse[]>("self-study", []);
}
