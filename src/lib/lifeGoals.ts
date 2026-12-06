import type { CourseGroup } from "@/types/plan";

/** the long-term goals behind /plan/life */
export const lifeGoals: CourseGroup[] = [
  {
    id: "net-worth",
    title: "net worth",
    courses: ["$200K by 22", "$1M by 24", "$2M by 26"],
  },
  {
    id: "cars",
    title: "cars",
    note: "one for me, one each for my parents.",
    courses: [
      "Porsche 911 GT3 by 24",
      "Red Corvette for my dad",
      "Mercedes for my mom",
    ],
  },
  {
    id: "houses",
    title: "houses",
    courses: [
      "Laguna Beach",
      "Hawaii",
      "Los Angeles",
      "Garden Grove",
      "Miami",
      "Michigan",
      "Chicago",
      "Penthouse in New York City",
    ],
  },
];
