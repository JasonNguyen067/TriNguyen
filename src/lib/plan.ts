import type { CourseGroup, Quarter, UpperDivTally } from "@/types/plan";

const UPPER_DIVS_NEEDED = 11;

/** the class plan behind /plan — the page is password-gated, but this file is public on github */
export const quarters: Quarter[] = [
  {
    id: "taken",
    term: "Taken",
    status: "done",
    courses: [
      "Operating Systems",
      "Data Structures and Algorithms in C/C++",
      "Introductory Computer Organization",
      "Software Testing and Quality Assurance",
      "Requirements Analysis and Engineering",
      "Human Computer Interaction",
      "Programming in Java",
    ],
  },
  {
    id: "winter-2027",
    term: "Winter 2027",
    status: "co-op",
    courses: [
      "CS 230 Distributed Systems (grad)",
      "CS 132 Computer Networks",
      "CS 131 Parallel and Distributed Systems (waitlisted)",
    ],
    upperDivs: { cs: 3, in4matx: 0 },
  },
  {
    id: "spring-2027",
    term: "Spring 2027",
    status: "co-op",
    courses: [
      "GE II (1 of 2)",
      "GE II (2 of 2)",
      "CS 238 Advanced Operating Systems (grad)",
    ],
    upperDivs: { cs: 1, in4matx: 0 },
  },
  {
    id: "summer-2027",
    term: "Summer 2027",
    status: "planned",
    courses: [],
  },
  {
    id: "fall-2027",
    term: "Fall 2027",
    status: "co-op",
    courses: ["ICS 139W", "GE IV", "GE III"],
  },
  {
    id: "winter-2028",
    term: "Winter 2028",
    status: "co-op",
    courses: ["CS 178", "CS 143B"],
    upperDivs: { cs: 2, in4matx: 0 },
  },
  {
    id: "spring-2028",
    term: "Spring 2028",
    status: "planned",
    courses: ["ICS 53", "ICS 161", "CS 142B"],
    upperDivs: { cs: 1, in4matx: 0 },
  },
];

/** upper divs already finished */
const doneTally: UpperDivTally = { cs: 1, in4matx: 3 };

/** every upper div placed in a quarter that isn't done yet */
const plannedTally: UpperDivTally = quarters.reduce(
  (sum, quarter) => ({
    cs: sum.cs + (quarter.upperDivs?.cs ?? 0),
    in4matx: sum.in4matx + (quarter.upperDivs?.in4matx ?? 0),
  }),
  { cs: 0, in4matx: 0 },
);

const doneCount = doneTally.cs + doneTally.in4matx;
/** left after the plan, counting in4matx toward the 11 */
const leftWithIn4matx =
  UPPER_DIVS_NEEDED - doneCount - plannedTally.cs - plannedTally.in4matx;
/** left after the plan, saving all 11 slots for compsci */
const leftCsOnly = UPPER_DIVS_NEEDED - doneTally.cs - plannedTally.cs;

export const upperDivsDone: CourseGroup = {
  id: "upper-divs-done",
  title: "upper divs done",
  note:
    `${doneCount} / ${UPPER_DIVS_NEEDED} if in4matx counts — the path to graduating or co-oping early. ` +
    `${doneTally.cs} / ${UPPER_DIVS_NEEDED} if i save all ${UPPER_DIVS_NEEDED} slots for compsci.`,
  count: `${doneCount} / ${UPPER_DIVS_NEEDED}`,
  courses: [
    "COMPSCI 143A Operating Systems",
    "IN4MATX 131 Human Computer Interaction",
    "IN4MATX 113 Requirements Engineering",
    "IN4MATX 115 Software Testing and Quality Assurance",
  ],
};

/** what's left to take, not yet placed in a quarter */
export const coursesLeft: CourseGroup[] = [
  {
    id: "non-cs-upper-divs",
    title: "non-cs upper divs",
    courses: [
      "ICS 161",
      "ICS 53",
      "ICS 139W",
      "GE III",
      "GE IV",
      "GE II (1 of 2)",
      "GE II (2 of 2)",
      "GE VI (language)",
    ],
  },
  {
    id: "cs-upper-divs",
    title: "cs upper divs",
    note:
      `after the quarters planned above: ${leftWithIn4matx} left if in4matx counts, ${leftCsOnly} if i save every slot for compsci. ` +
      "the list is the ones i definitely want to take.",
    count: `${leftWithIn4matx} / ${leftCsOnly}`,
    courses: [
      "CS 238 Advanced Operating Systems (grad)",
      "CS 178",
      "CS 143B",
      "CS 142B",
    ],
  },
];

/** things to keep in mind while planning */
export const reminders: CourseGroup[] = [
  {
    id: "co-op-quarters",
    title: "co-op quarters",
    note: "the ones i'm definitely aiming for.",
    courses: ["Winter 2027", "Spring 2027", "Fall 2027", "Winter 2028"],
  },
  {
    id: "during-co-op",
    title: "take during a co-op",
    note: "lighter classes so i don't lose time while working.",
    courses: [
      "GE III",
      "GE IV",
      "GE II (1 of 2)",
      "GE II (2 of 2)",
      "ICS 139W",
      "CS 178",
      "CS 142A Compilers",
    ],
  },
  {
    id: "project-courses",
    title: "2 project courses",
    note:
      "need 2 cs upper div project courses to graduate. " +
      "143b for sure, 142b probably, advanced os if a petition gets it counted. " +
      "bump the count as each one is done.",
    count: "0 / 2",
    courses: [
      "CS 143B",
      "CS 142B (probably)",
      "CS 238 Advanced Operating Systems (if i can petition)",
    ],
  },
];
