import { supabase } from "../lib/supabase";
import type { Tables } from "../types/database";
import { dayRange, toDateKey, todayKey } from "../lib/dates";
import { requireUser } from "./auth";

export type Workout = Tables<"workouts">;

export async function getTodayWorkout(): Promise<Workout | null> {
  const user = await requireUser();
  const today = todayKey();
  const { start, end } = dayRange(today);
  const { data, error } = await supabase
    .from("workouts")
    .select("id, user_id, started_at, notes")
    .gte("started_at", start)
    .lte("started_at", end)
    .eq("user_id", user.id)
    .order("started_at", { ascending: true })
    .limit(1)
    .maybeSingle();
  if (error) throw error;
  return data;
}

export async function startWorkout(): Promise<Workout> {
  const user = await requireUser();
  const now = new Date().toISOString();
  const { data, error } = await supabase
    .from("workouts")
    .insert([{ user_id: user.id, started_at: now, notes: null }])
    .select("id, user_id, started_at, notes")
    .single();
  if (error) throw error;
  return data;
}

export async function listWorkoutsByDate(
  dateStr: string,
): Promise<Pick<Workout, "id" | "started_at" | "notes">[]> {
  const user = await requireUser();
  const { start, end } = dayRange(dateStr);
  const { data, error } = await supabase
    .from("workouts")
    .select("id, started_at, notes")
    .gte("started_at", start)
    .lte("started_at", end)
    .eq("user_id", user.id)
    .order("started_at", { ascending: true });
  if (error) throw error;
  return data;
}

export async function listWorkoutDatesInRange(fromISO: string, toISO: string) {
  const user = await requireUser();
  const { data, error } = await supabase
    .from("workouts")
    .select("started_at")
    .gte("started_at", fromISO)
    .lte("started_at", toISO)
    .eq("user_id", user.id);
  if (error) throw error;
  const set = new Set<string>();
  for (const w of data) {
    const ds = toDateKey(w.started_at);
    set.add(ds);
  }
  return Array.from(set);
}

export async function deleteWorkoutsOnDate(dateKey: string): Promise<void> {
  const user = await requireUser();
  const { start, end } = dayRange(dateKey);
  const { error } = await supabase
    .from("workouts")
    .delete()
    .gte("started_at", start)
    .lte("started_at", end)
    .eq("user_id", user.id);
  if (error) throw error;
}
