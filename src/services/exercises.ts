import { supabase } from "../lib/supabase";
import type { Tables } from "../types/database";
import { requireUser } from "./auth";

export type Exercise = Tables<"exercises">;

export async function listExercises(): Promise<Exercise[]> {
  await requireUser();
  const { data, error } = await supabase
    .from("exercises")
    .select("id, name, muscle_group")
    .order("name", { ascending: true });
  if (error) throw error;
  return data;
}
