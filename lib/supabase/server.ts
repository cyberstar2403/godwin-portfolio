import { createServerClient } from "@supabase/ssr";
import { createClient } from "@supabase/supabase-js";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { cache } from "react";
import { serverFetch, sessionCookieOptions, supabaseConfig } from "@/lib/supabase/config";

export function publicSupabase() {
  const config = supabaseConfig();
  if (!config) return null;
  return createClient(config.url, config.key, {
    auth: { autoRefreshToken: false, persistSession: false, detectSessionInUrl: false },
    global: { fetch: serverFetch },
  });
}

export async function sessionSupabase() {
  const config = supabaseConfig();
  if (!config) return null;
  const jar = await cookies();
  return createServerClient(config.url, config.key, {
    global: { fetch: serverFetch },
    cookieOptions: sessionCookieOptions,
    cookies: {
      getAll: () => jar.getAll(),
      setAll: (changes) => {
        try {
          for (const { name, value, options } of changes) jar.set(name, value, options);
        } catch {
          // The proxy refreshes cookies before server components render.
        }
      },
    },
  });
}

export const portfolioAccess = cache(async () => {
  const client = await sessionSupabase();
  if (!client) return { state: "unconfigured" } as const;
  const { data: { user } } = await client.auth.getUser();
  if (!user) return { state: "signed-out" } as const;
  const { data, error } = await client.rpc("portfolio_is_owner");
  if (error) throw new Error("Could not verify portfolio ownership.");
  if (data !== true) return { state: "denied" } as const;
  return { state: "owner", client, user } as const;
});

export async function requirePortfolioOwner() {
  const access = await portfolioAccess();
  if (access.state !== "owner") redirect("/admin/");
  return access;
}
