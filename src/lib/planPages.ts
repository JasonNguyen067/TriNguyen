import type { PlanPage } from "@/types/planPage";

/** every private plan under /plan — add a page here and it shows on the index */
export const planPages: PlanPage[] = [
  {
    href: "/plan/winter-break",
    title: "Winter Break Goals",
    blurb: "neetcode, the topics left, fundamentals, and uvsa.",
  },
  {
    href: "/plan/school",
    title: "Course / School Plans",
    blurb: "classes quarter by quarter, upper divs left, co-op quarters.",
  },
  {
    href: "/plan/life",
    title: "Life Goal Plans",
    blurb: "the long-term stuff, beyond school and work.",
  },
  {
    href: "/plan/side-hustle",
    title: "Side Hustle / Skills Plans",
    blurb: "what i'm building on the side and the skills it takes.",
  },
  {
    href: "/plan/projects",
    title: "Project Plans",
    blurb: "what i'm building now, what's next, and where my time goes.",
  },
  {
    href: "/plan/self-study",
    title: "Self-Study Courses",
    blurb: "public syllabi to relearn the fundamentals, every project done.",
  },
];
