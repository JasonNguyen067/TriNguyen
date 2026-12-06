import type { CourseGroup, Quarter } from "@/types/plan";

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
    status: "planned",
    courses: ["CS 230 Distributed Systems (grad)"],
  },
  {
    id: "spring-2027",
    term: "Spring 2027",
    status: "planned",
    courses: [],
  },
];

/** what's left to take, not yet placed in a quarter */
export const coursesLeft: CourseGroup[] = [
  {
    id: "non-cs-upper-divs",
    title: "non-cs upper divs",
    courses: [],
  },
  {
    id: "cs-upper-divs",
    title: "cs upper divs",
    note: "ones i definitely want to take",
    courses: [],
  },
];
