import { readLocalJson } from "@/lib/localData";
import type { CourseGroup, Quarter, UpperDivTally } from "@/types/plan";

const UPPER_DIVS_NEEDED = 11;

/** the shape of data/school.local.json */
type SchoolPlanFile = {
  quarters: Quarter[];
  /** upper divs already finished */
  doneTally: UpperDivTally;
  upperDivsDone: { title: string; courses: string[] };
  coursesLeft: CourseGroup[];
  reminders: CourseGroup[];
};

const EMPTY: SchoolPlanFile = {
  quarters: [],
  doneTally: { cs: 0, in4matx: 0 },
  upperDivsDone: { title: "upper divs done", courses: [] },
  coursesLeft: [],
  reminders: [],
};

/** every upper div placed in a quarter */
function sumPlanned(quarters: Quarter[]): UpperDivTally {
  return quarters.reduce(
    (sum, quarter) => ({
      cs: sum.cs + (quarter.upperDivs?.cs ?? 0),
      in4matx: sum.in4matx + (quarter.upperDivs?.in4matx ?? 0),
    }),
    { cs: 0, in4matx: 0 },
  );
}

/** the class plan, with the upper div counters worked out from the quarters */
export function getSchoolPlan() {
  const file = readLocalJson<SchoolPlanFile>("school", EMPTY);
  const { quarters, doneTally } = file;
  const planned = sumPlanned(quarters);

  const doneCount = doneTally.cs + doneTally.in4matx;
  /** left after the plan, counting in4matx toward the 11 */
  const leftWithIn4matx =
    UPPER_DIVS_NEEDED - doneCount - planned.cs - planned.in4matx;
  /** left after the plan, saving all 11 slots for compsci */
  const leftCsOnly = UPPER_DIVS_NEEDED - doneTally.cs - planned.cs;

  const upperDivsDone: CourseGroup = {
    id: "upper-divs-done",
    title: file.upperDivsDone.title,
    note:
      `${doneCount} / ${UPPER_DIVS_NEEDED} if in4matx counts — the path to graduating or co-oping early. ` +
      `${doneTally.cs} / ${UPPER_DIVS_NEEDED} if i save all ${UPPER_DIVS_NEEDED} slots for compsci.`,
    count: `${doneCount} / ${UPPER_DIVS_NEEDED}`,
    courses: file.upperDivsDone.courses,
  };

  const coursesLeft = file.coursesLeft.map((group) =>
    group.id === "cs-upper-divs"
      ? {
          ...group,
          note:
            `after the quarters planned above: ${leftWithIn4matx} left if in4matx counts, ${leftCsOnly} if i save every slot for compsci. ` +
            (group.note ?? ""),
          count: `${leftWithIn4matx} / ${leftCsOnly}`,
        }
      : group,
  );

  return { quarters, upperDivsDone, coursesLeft, reminders: file.reminders };
}
