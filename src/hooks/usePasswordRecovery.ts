import { useEffect, useState } from "react";
import { openedFromResetLink, supabase } from "../lib/supabase";

/** True while the user arrived from a reset link and still has to pick a new password. */
export function usePasswordRecovery() {
  const [recovering, setRecovering] = useState(openedFromResetLink);

  useEffect(() => {
    const { data } = supabase.auth.onAuthStateChange((event) => {
      if (event === "PASSWORD_RECOVERY") setRecovering(true);
    });
    return () => data.subscription.unsubscribe();
  }, []);

  return { recovering, finish: () => setRecovering(false) };
}
