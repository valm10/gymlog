import { Platform } from "react-native";
import { supabase } from "../lib/supabase";

const WEB_URL = "https://gymlogvercel.vercel.app";

export async function requireUser() {
  const { data, error } = await supabase.auth.getUser();
  if (error) throw error;
  const user = data.user;
  if (!user) throw new Error("not authenticated");
  return user;
}

export async function sendResetLink(email: string): Promise<void> {
  const redirectTo = Platform.OS === "web" ? window.location.origin : WEB_URL;
  const { error } = await supabase.auth.resetPasswordForEmail(email, {
    redirectTo,
  });
  if (error) throw error;
}

export async function updatePassword(password: string): Promise<void> {
  const { error } = await supabase.auth.updateUser({ password });
  if (error) throw error;
}
