export type QuarterStatus = "done" | "current" | "planned";

export type Quarter = {
  id: string;
  /** "Winter 2027" */
  term: string;
  status: QuarterStatus;
  courses: string[];
};

/** a bucket of courses still to take, not yet placed in a quarter */
export type CourseGroup = {
  id: string;
  title: string;
  note?: string;
  courses: string[];
};
