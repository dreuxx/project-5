import { useEffect, useState } from "react";
import { supabase } from "../services/session";

export default function useSession() {
  const [session, setSession] = useState(null);
  const [loading, setLoading] = useState(Boolean(supabase));
  const [error, setError] = useState("");

  useEffect(() => {
    if (!supabase) return;
    let active = true;
    let eventReceived = false;
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_, next) => {
      if (!active) return;
      eventReceived = true;
      setSession(next);
      setLoading(false);
      setError("");
    });
    async function restore() {
      try {
        const { data, error } = await supabase.auth.getSession();
        if (!active || eventReceived) return;
        if (error) throw error;
        setSession(data.session);
      } catch {
        if (active && !eventReceived)
          setError("Could not restore your session. Sign in again.");
      } finally {
        if (active) setLoading(false);
      }
    }
    restore();
    return () => {
      active = false;
      subscription.unsubscribe();
    };
  }, []);

  return { session, loading, error };
}
