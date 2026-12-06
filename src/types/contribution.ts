export type ContributionDay = {
  /** ISO date, "2027-01-01" */
  date: string;
  count: number;
};

/** one column of the chart, sunday → saturday */
export type ContributionWeek = ContributionDay[];
