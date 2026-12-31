import { supabase } from "../lib/supabase";
import type { Tables } from "../types/database";
import { dayRange } from "../lib/dates";
import { requireUser } from "./auth";
import type { HistoryRow } from "../lib/progress";

export type SetRow = Tables<"sets"> & { exercises: { name: string } | null };

export type ExerciseSummaryForDate = {
  exercise_id: string;
  name: string;
  sets: number;
  lastReps: number;
  lastWeight: number;
};

export async function listSets(workoutId: string): Promise<SetRow[]> {
  await requireUser();
  const { data, error } = await supabase
    .from("sets")
    .select(
      "id, workout_id, exercise_id, set_number, reps, weight_kg, created_at, exercises(name)",
    )
    .eq("workout_id", workoutId)
    .order("created_at", { ascending: true });
  if (error) throw error;
  return data;
}

export async function addSet(
  workoutId: string,
  exerciseId: string,
  setNumber: number | null,
  reps: number,
  weightKg: number,
): Promise<SetRow> {
  await requireUser();
  if (!Number.isFinite(reps) || reps <= 0) throw new Error("Invalid reps");
  if (!Number.isFinite(weightKg) || weightKg < 0)
    throw new Error("Invalid weight");

  const { data, error } = await supabase
    .from("sets")
    .insert([
      {
        workout_id: workoutId,
        exercise_id: exerciseId,
        set_number: setNumber,
        reps,
        weight_kg: weightKg,
      },
    ])
    .select(
      "id, workout_id, exercise_id, set_number, reps, weight_kg, created_at, exercises(name)",
    )
    .single();
  if (error) throw error;
  return data;
}

export async function deleteSet(setId: string): Promise<void> {
  await requireUser();
  const { error } = await supabase.from("sets").delete().eq("id", setId);
  if (error) throw error;
}

/* Day aggregation */
export async function listExercisesDoneOnDate(
  dateStr: string,
): Promise<ExerciseSummaryForDate[]> {
  const user = await requireUser();
  const { start, end } = dayRange(dateStr);

  const { data, error } = await supabase
    .from("sets")
    .select(
      `
      exercise_id,
      reps,
      weight_kg,
      created_at,
      exercises(name),
      workouts!inner(started_at, user_id)
    `,
    )
    .gte("workouts.started_at", start)
    .lte("workouts.started_at", end)
    .eq("workouts.user_id", user.id)
    .order("created_at", { ascending: true });

  if (error) throw error;

  const map = new Map<string, ExerciseSummaryForDate>();
  for (const row of data) {
    const id = row.exercise_id;
    const name = row.exercises?.name ?? "Exercise";
    const reps = row.reps;
    const weight = row.weight_kg;

    const prev = map.get(id);
    if (!prev) {
      map.set(id, {
        exercise_id: id,
        name,
        sets: 1,
        lastReps: reps,
        lastWeight: weight,
      });
    } else {
      prev.sets += 1;
      prev.lastReps = reps ?? prev.lastReps;
      prev.lastWeight = weight ?? prev.lastWeight;
    }
  }

  return Array.from(map.values()).sort((a, b) => a.name.localeCompare(b.name));
}

/** Every set of one exercise with the date of its workout. */
export async function listExerciseHistory(
  exerciseId: string,
): Promise<HistoryRow[]> {
  await requireUser();
  const { data, error } = await supabase
    .from("sets")
    .select("reps, weight_kg, workouts!inner(started_at)")
    .eq("exercise_id", exerciseId);
  if (error) throw error;
  return data.map((r) => ({
    reps: r.reps,
    weight_kg: r.weight_kg,
    started_at: r.workouts.started_at,
  }));
}
