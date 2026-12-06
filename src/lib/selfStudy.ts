import type { StudyCourse } from "@/types/plan";

/** public courses to relearn the fundamentals from — read the syllabus, do every project */
export const studyCourses: StudyCourse[] = [
  {
    id: "umich-eecs-280",
    school: "UMich",
    code: "EECS 280",
    title: "Programming and Introductory Data Structures",
    note: "c++ from the ground up, with beginner dsa projects.",
    status: "not started",
    projects: [],
  },
  {
    id: "uci-ics-46",
    school: "UCI",
    code: "ICS 46",
    title: "Data Structures (Klefstad)",
    note: "c++ data structures, klefstad's version.",
    status: "not started",
    projects: [],
  },
  {
    id: "berkeley-cs-61a",
    school: "UC Berkeley",
    code: "CS 61A",
    title: "Structure and Interpretation of Computer Programs",
    note: "python, recursion, and how programs are built.",
    status: "not started",
    projects: [],
  },
];
