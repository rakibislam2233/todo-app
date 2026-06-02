// lib/db.ts
import { getCloudflareContext } from "@opennextjs/cloudflare";

export const getDb = (): D1Database => {
  const { env } = getCloudflareContext();

  if (!env.DB) {
    throw new Error(
      "D1 Database binding 'DB' not found. Check wrangler.jsonc bindings.",
    );
  }

  return env.DB;
};
