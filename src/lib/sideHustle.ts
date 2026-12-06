import type { CourseGroup } from "@/types/plan";

type PlanSection = {
  id: string;
  title: string;
  groups: CourseGroup[];
};

/** what to learn before trading again — the nvidia lesson, turned into a syllabus */
const tradingTopics: CourseGroup[] = [
  {
    id: "trading",
    title: "trading",
    note: "rules first, so the next position isn't greed.",
    courses: [
      "Key indicators",
      "Swing trade rules — entries, exits, position sizing",
      "Keep cash on the side to buy dips",
      "QQQ / TQQQ trading based off the fed",
    ],
  },
  {
    id: "macro",
    title: "macro",
    note: "the crowd moves the price, not just the balance sheet.",
    courses: [
      "The fed and how rates move markets",
      "Consumer sentiment",
      "Market sentiment around ai",
      "IPOs that pull money out of a sector",
    ],
  },
  {
    id: "tech-stack",
    title: "the tech stack",
    note: "how each layer relies on the one below it.",
    courses: [
      "Chip design — Nvidia, AMD",
      "Manufacturing — TSMC",
      "Memory — HBM from SK Hynix, Micron, Samsung",
      "Equipment — ASML lithography",
      "Buyers — hyperscalers like Microsoft, Google, Amazon, Meta",
    ],
  },
];

const buildIdeas: CourseGroup[] = [
  {
    id: "startup",
    title: "startup",
    note:
      "something that actually generates revenue and profit. " +
      "a workout app maybe — still figuring out how that would make real money.",
    courses: ["Workout app", "Figure out the business model"],
  },
  {
    id: "roblox",
    title: "roblox games",
    note: "definitely doing this one.",
    courses: ["Learn to make Roblox games", "Study Roblox developers"],
  },
  {
    id: "fitness-content",
    title: "fitness content",
    note: "maybe.",
    courses: ["Post fitness content on social media"],
  },
];

const physicalSkills: CourseGroup[] = [
  {
    id: "fighting",
    title: "fighting",
    courses: ["Kickboxing to a good degree", "Jiu jitsu"],
  },
  {
    id: "running",
    title: "running",
    courses: ["Sub 2:00 half marathon", "Then sub 1:45"],
  },
];

export const sideHustleSections: PlanSection[] = [
  { id: "trading", title: "Learn Trading", groups: tradingTopics },
  { id: "build", title: "Build", groups: buildIdeas },
  { id: "skills", title: "Skills", groups: physicalSkills },
];
