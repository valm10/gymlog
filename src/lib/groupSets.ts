import type { SetRow } from "../services/sets";

export type Section = { title: string; exerciseId: string; data: SetRow[] };

/** Group sets by exercise, in the order each exercise first appears,
 *  with each group's sets sorted by set number. */
export function groupSetsByExercise(
  sets: SetRow[],
  names: Record<string, string>,
): Section[] {
  const order: string[] = [];
  const map: Record<string, SetRow[]> = {};
  for (const s of sets) {
    const k = s.exercise_id;
    if (!map[k]) {
      map[k] = [];
      order.push(k);
    }
    map[k].push(s);
  }
  return order.map((exerciseId) => ({
    title: names[exerciseId] || "Exercise",
    exerciseId,
    data: map[exerciseId]
      .slice()
      .sort((a, b) => (a.set_number ?? 0) - (b.set_number ?? 0)),
  }));
}
