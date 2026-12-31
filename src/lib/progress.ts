import { toDateKey } from "./dates";

export type HistoryRow = {
  reps: number;
  weight_kg: number;
  started_at: string;
};

export type DayBest = { date: string; weightKg: number; reps: number };

function isBetter(a: DayBest, b: DayBest): boolean {
  return (
    a.weightKg > b.weightKg || (a.weightKg === b.weightKg && a.reps > b.reps)
  );
}

/** Heaviest set on each local day (more reps wins a tie), newest day first. */
export function bestSetPerDay(rows: HistoryRow[]): DayBest[] {
  const byDay = new Map<string, DayBest>();
  for (const r of rows) {
    const candidate = {
      date: toDateKey(r.started_at),
      weightKg: Number(r.weight_kg),
      reps: r.reps,
    };
    const current = byDay.get(candidate.date);
    if (!current || isBetter(candidate, current)) {
      byDay.set(candidate.date, candidate);
    }
  }
  return [...byDay.values()].sort((a, b) => b.date.localeCompare(a.date));
}

/** The best set across all days, or null when there are none. */
export function personalBest(days: DayBest[]): DayBest | null {
  return days.reduce<DayBest | null>(
    (best, d) => (!best || isBetter(d, best) ? d : best),
    null,
  );
}
