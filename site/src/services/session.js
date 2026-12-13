import { createClient } from "@supabase/supabase-js";

export const apiUrl = import.meta.env.VITE_API_URL?.replace(/\/$/, "");
const url = import.meta.env.VITE_SUPABASE_URL;
const key = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;
export const supabase = url && key && apiUrl ? createClient(url, key) : null;
