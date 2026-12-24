import { getSupabaseConfig } from "@/lib/supabase";
import type { SupabaseAuthHealthResult } from "@/types/health";

const REQUEST_TIMEOUT_MS = 8000;

async function fetchWithTimeout(
  url: string,
  publishableKey: string,
  timeoutMs: number,
): Promise<Response> {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeoutMs);

  try {
    return await fetch(url, {
      method: "GET",
      cache: "no-store",
      headers: {
        Accept: "application/json",
        apikey: publishableKey,
      },
      signal: controller.signal,
    });
  } finally {
    clearTimeout(timeoutId);
  }
}

/**
 * Checks Supabase Auth service health without reading any database table data.
 * Never logs or returns keys, URLs, or internal error details.
 */
export async function checkSupabaseAuthHealth(
  timeoutMs: number = REQUEST_TIMEOUT_MS,
): Promise<SupabaseAuthHealthResult> {
  const config = getSupabaseConfig();
  if (!config) {
    return { auth: "unavailable", configured: false };
  }

  try {
    const response = await fetchWithTimeout(
      `${config.url}/auth/v1/health`,
      config.publishableKey,
      timeoutMs,
    );
    return {
      auth: response.ok ? "connected" : "unavailable",
      configured: true,
    };
  } catch {
    return { auth: "unavailable", configured: true };
  }
}
