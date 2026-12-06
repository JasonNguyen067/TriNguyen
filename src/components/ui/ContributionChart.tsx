import type { ContributionDay, ContributionWeek } from "@/types/contribution";

type ContributionChartProps = {
  weeks: ContributionWeek[];
};

/** count → cell shade, github-style: empty, then four steps of orange */
function shadeFor(count: number) {
  if (count === 0) return "bg-foreground/10";
  if (count < 3) return "bg-orange-400/30";
  if (count < 6) return "bg-orange-400/55";
  if (count < 10) return "bg-orange-400/80";
  return "bg-orange-400";
}

function DayCell({ day }: { day: ContributionDay }) {
  const label = `${day.count} contribution${day.count === 1 ? "" : "s"} on ${day.date}`;
  return (
    <span
      title={label}
      aria-label={label}
      className={`block h-2 w-2 rounded-[2px] ${shadeFor(day.count)}`}
    />
  );
}

function WeekColumn({ week }: { week: ContributionWeek }) {
  return (
    <div className="flex flex-col gap-[3px]">
      {week.map((day) => (
        <DayCell key={day.date} day={day} />
      ))}
    </div>
  );
}

export default function ContributionChart({ weeks }: ContributionChartProps) {
  const total = weeks.flat().reduce((sum, day) => sum + day.count, 0);

  return (
    <figure>
      <div className="flex gap-[3px] overflow-x-auto pb-1">
        {weeks.map((week) => (
          <WeekColumn key={week[0]?.date} week={week} />
        ))}
      </div>
      <figcaption className="mt-2 text-[11px] text-foreground/45">
        {total} contributions in the last year
      </figcaption>
    </figure>
  );
}
