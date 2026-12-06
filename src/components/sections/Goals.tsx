import ContributionChart from "@/components/ui/ContributionChart";
import GoalCard from "@/components/ui/GoalCard";
import SectionHeader from "@/components/ui/SectionHeader";
import { formatIndex } from "@/lib/format";
import { getContributionWeeks } from "@/lib/github";
import { goalGroups } from "@/lib/goals";
import type { ContributionWeek } from "@/types/contribution";
import type { Goal } from "@/types/goal";

type TrackedGoalProps = {
  goal: Goal;
  weeks: ContributionWeek[] | null;
};

function TrackedGoal({ goal, weeks }: TrackedGoalProps) {
  const showChart = goal.tracker === "github" && weeks;

  return (
    <GoalCard goal={goal}>
      {showChart && <ContributionChart weeks={weeks} />}
    </GoalCard>
  );
}

export default async function Goals() {
  const weeks = await getContributionWeeks();

  return (
    <>
      {goalGroups.map((group, index) => (
        <section key={group.id} className="px-6 pb-24 lg:px-12">
          <SectionHeader
            number={formatIndex(index + 1)}
            title={group.title}
            blurb={group.blurb}
            size="compact"
          />

          <div role="list" className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {group.goals.map((goal) => (
              <TrackedGoal key={goal.id} goal={goal} weeks={weeks} />
            ))}
          </div>
        </section>
      ))}
    </>
  );
}
