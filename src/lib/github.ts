import type { ContributionWeek } from "@/types/contribution";

const GITHUB_LOGIN = "JasonNguyen067";

const QUERY = `
  query ($login: String!) {
    user(login: $login) {
      contributionsCollection {
        contributionCalendar {
          weeks {
            contributionDays {
              date
              contributionCount
            }
          }
        }
      }
    }
  }
`;

type CalendarResponse = {
  data?: {
    user: {
      contributionsCollection: {
        contributionCalendar: {
          weeks: {
            contributionDays: { date: string; contributionCount: number }[];
          }[];
        };
      };
    } | null;
  };
};

/**
 * the last year of contributions, private repos included — the token
 * authenticates as me, so GitHub counts what only I can see.
 * returns null when the token is missing or the request fails, so the
 * page still renders without the chart.
 */
export async function getContributionWeeks(): Promise<ContributionWeek[] | null> {
  const token = process.env.GITHUB_TOKEN;
  if (!token) return null;

  try {
    const res = await fetch("https://api.github.com/graphql", {
      method: "POST",
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify({ query: QUERY, variables: { login: GITHUB_LOGIN } }),
      // refresh at most once an hour
      next: { revalidate: 3600 },
    });
    if (!res.ok) return null;

    const json: CalendarResponse = await res.json();
    const weeks = json.data?.user?.contributionsCollection.contributionCalendar.weeks;
    if (!weeks) return null;

    return weeks.map((week) =>
      week.contributionDays.map((day) => ({
        date: day.date,
        count: day.contributionCount,
      })),
    );
  } catch {
    return null;
  }
}
