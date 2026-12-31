import { useEffect, useMemo, useState } from "react";
import { listExercises, type Exercise } from "../services/exercises";
import { getTodayWorkout, startWorkout } from "../services/workouts";
import { addSet, deleteSet, listSets, type SetRow } from "../services/sets";
import { groupSetsByExercise } from "../lib/groupSets";

/** Loads today's workout and the exercise list, and adds or removes sets. */
export function useWorkout() {
  const [workoutId, setWorkoutId] = useState<string | null>(null);
  const [exercises, setExercises] = useState<Exercise[]>([]);
  const [sets, setSets] = useState<SetRow[]>([]);
  const [error, setError] = useState<unknown>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const workout = (await getTodayWorkout()) ?? (await startWorkout());
      const [todaySets, allExercises] = await Promise.all([
        listSets(workout.id),
        listExercises(),
      ]);
      if (cancelled) return;
      setWorkoutId(workout.id);
      setSets(todaySets);
      setExercises(allExercises);
    })()
      .catch((e) => {
        if (!cancelled) setError(e);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const exerciseNames = useMemo(
    () => Object.fromEntries(exercises.map((e) => [e.id, e.name])),
    [exercises],
  );

  const sections = useMemo(
    () => groupSetsByExercise(sets, exerciseNames),
    [sets, exerciseNames],
  );

  /** Save `count` sets of one exercise, numbered after the existing ones. */
  async function addSets(
    exerciseId: string,
    reps: number,
    weightKg: number,
    count: number,
  ) {
    if (!workoutId) throw new Error("Start a workout first.");
    const firstNumber =
      sets.filter((s) => s.exercise_id === exerciseId).length + 1;
    const created: SetRow[] = [];
    for (let i = 0; i < count; i += 1) {
      created.push(
        await addSet(workoutId, exerciseId, firstNumber + i, reps, weightKg),
      );
    }
    setSets((prev) => [...prev, ...created]);
  }

  async function removeSet(id: string) {
    await deleteSet(id);
    setSets((prev) => prev.filter((s) => s.id !== id));
  }

  return { loading, exercises, sections, error, addSets, removeSet };
}
