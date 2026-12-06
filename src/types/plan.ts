export type QuarterStatus = "done" | "current" | "planned" | "co-op";

/** how many of a quarter's classes are upper div electives, by department */
export type UpperDivTally = {
  cs: number;
  in4matx: number;
};

export type Quarter = {
  id: string;
  /** "Winter 2027" */
  term: string;
  status: QuarterStatus;
  courses: string[];
  /** upper divs planned this quarter — each one decrements the 11 left */
  upperDivs?: UpperDivTally;
};

/** a bucket of courses still to take, not yet placed in a quarter */
export type CourseGroup = {
  id: string;
  title: string;
  note?: string;
  /** shown in place of the list length when the number isn't settled yet: "7 / 10" */
  count?: string;
  courses: string[];
};

/** a public course i'm working through on my own, projects and all */
export type StudyCourse = {
  id: string;
  school: string;
  /** "EECS 280" */
  code: string;
  title: string;
  /** what it's for, in one line */
  note: string;
  status: "not started" | "in progress" | "done";
  /** the practice projects, in order */
  projects: string[];
};

/** a titled row of cards on a plan page */
export type PlanSection = {
  id: string;
  title: string;
  groups: CourseGroup[];
};
