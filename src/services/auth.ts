import { supabase } from "../lib/supabase";

export async function requireUser() {
  const { data, error } = await supabase.auth.getUser();
  if (error) throw error;
  const user = data.user;
  if (!user) throw new Error("not authenticated");
  return user;
}
