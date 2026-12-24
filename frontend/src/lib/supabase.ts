import type { Database } from "@/types/supabase";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";

export interface SupabaseConfig {
  readonly url: string;
  readonly publishableKey: string;
}

function isValidHttpUrl(value: string): boolean {
  try {
    const parsed = new URL(value);
    return parsed.protocol === "http:" || parsed.protocol === "https:";
  } catch {
    return false;
  }
}

export function getSupabaseConfig(): SupabaseConfig | null {
  const url = import.meta.env.VITE_SUPABASE_URL?.trim();
  const publishableKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY?.trim();

  if (!url || !publishableKey || !isValidHttpUrl(url)) {
    return null;
  }

  return {
    url: url.replace(/\/+$/, ""),
    publishableKey,
  };
}

const config = getSupabaseConfig();

export const isSupabaseConfigured: boolean = config !== null;

/**
 * Single typed Supabase client using only the public URL and publishable key.
 * Row Level Security (RLS) is the security boundary for all data access.
 */
export const supabase: SupabaseClient<Database> | null = config
  ? createClient<Database>(config.url, config.publishableKey)
  : null;
