import dayjs from "dayjs";

const DATE_KEY_FORMAT = "YYYY-MM-DD";

/** "YYYY-MM-DD" of a date in the user's local time. */
export function toDateKey(date: Date | string): string {
  return dayjs(date).format(DATE_KEY_FORMAT);
}

/** "YYYY-MM-DD" for today, in local time. */
export function todayKey(): string {
  return toDateKey(new Date());
}

/** Start and end of a local day, as UTC ISO strings for Supabase. */
export function dayRange(dateKey: string): { start: string; end: string } {
  const day = dayjs(dateKey);
  return {
    start: day.startOf("day").toISOString(),
    end: day.endOf("day").toISOString(),
  };
}

/** Start and end of a local month (month is 1–12), as UTC ISO strings. */
export function monthRange(
  year: number,
  month: number,
): { from: string; to: string } {
  const first = dayjs(new Date(year, month - 1, 1));
  return {
    from: first.startOf("month").toISOString(),
    to: first.endOf("month").toISOString(),
  };
}
