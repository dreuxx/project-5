import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import type { RequestHandler } from "express";
import type { Database } from "./database.types.ts";
import { HttpError } from "./errors.ts";

declare global {
  namespace Express {
    interface Locals {
      userId: string;
      db: SupabaseClient<Database>;
    }
  }
}

const auth = {
  persistSession: false,
  autoRefreshToken: false,
  detectSessionInUrl: false,
};
let verifier: SupabaseClient | undefined;

export const requireUser: RequestHandler = async (req, res, next) => {
  res.set("Cache-Control", "private, no-store");
  const token = req.get("authorization")?.match(/^Bearer ([^\s,]+)$/i)?.[1];
  const unauthorized = new HttpError(
    401,
    "Sign in again to open your notebook.",
  );
  if (!token) throw unauthorized;

  const {
    SUPABASE_URL: url,
    SUPABASE_SECRET_KEY: secret,
    SUPABASE_PUBLISHABLE_KEY: key,
  } = process.env;
  if (!url || !secret || !key || key === secret || key.startsWith("sb_secret_"))
    throw new HttpError(503, "The notebook is not configured.");

  // Only Auth uses the secret. Never query the table with it.
  verifier ??= createClient(url, secret, { auth });
  const { data, error } = await verifier.auth.getUser(token);
  if (error && (!error.status || error.status >= 500))
    throw new HttpError(503, "Sign-in service unavailable. Please retry.");
  if (error || !data.user?.id) throw unauthorized;

  res.locals.userId = data.user.id;
  res.locals.db = createClient<Database>(url, key, {
    auth,
    global: { headers: { Authorization: "Bearer " + token } },
  });
  next();
};
