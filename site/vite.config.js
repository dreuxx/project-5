import react from "@vitejs/plugin-react";
import { defineConfig, loadEnv } from "vite";

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "VITE_");
  const key = env.VITE_SUPABASE_PUBLISHABLE_KEY;
  if (key && !key.startsWith("sb_publishable_")) {
    throw new Error("Use the public Supabase publishable key in site/.env.");
  }
  for (const url of [env.VITE_API_URL, env.VITE_SUPABASE_URL]) {
    if (!url) continue;
    const origin = new URL(url);
    const local = ["localhost", "127.0.0.1"].includes(origin.hostname);
    if (
      origin.origin !== url.replace(/\/$/, "") ||
      (!local && origin.protocol !== "https:")
    )
      throw new Error("Use an HTTPS origin or a local development address.");
  }
  if (
    process.env.VERCEL &&
    (!key || !env.VITE_API_URL || !env.VITE_SUPABASE_URL)
  )
    throw new Error("Set the three site variables before deploying.");
  return {
    plugins: [react()],
    build: {
      rolldownOptions: {
        output: {
          codeSplitting: {
            groups: [{ name: "supabase", test: /node_modules\/@supabase\// }],
          },
        },
      },
    },
  };
});
