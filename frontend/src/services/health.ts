import type {
  ApiHealthResponse,
  DatabaseHealthResponse,
  ServiceConnectionState,
  SystemHealthSnapshot,
} from "@/types/health";

const DEFAULT_API_BASE_URL = "http://localhost:8000/api/v1";
const REQUEST_TIMEOUT_MS = 8000;

function getApiBaseUrl(): string {
  const configured = process.env.NEXT_PUBLIC_API_BASE_URL?.trim();
  const baseUrl = configured && configured.length > 0 ? configured : DEFAULT_API_BASE_URL;
  return baseUrl.replace(/\/+$/, "");
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function isApiHealthResponse(value: unknown): value is ApiHealthResponse {
  return isRecord(value) && value.status === "ok";
}

function isDatabaseHealthResponse(value: unknown): value is DatabaseHealthResponse {
  return (
    isRecord(value) &&
    (value.status === "ok" || value.status === "error") &&
    (value.database === "connected" || value.database === "unavailable")
  );
}

async function fetchWithTimeout(url: string, timeoutMs: number): Promise<Response> {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeoutMs);

  try {
    return await fetch(url, {
      method: "GET",
      cache: "no-store",
      headers: {
        Accept: "application/json",
      },
      signal: controller.signal,
    });
  } finally {
    clearTimeout(timeoutId);
  }
}

export async function checkApiHealth(
  timeoutMs: number = REQUEST_TIMEOUT_MS,
): Promise<ServiceConnectionState> {
  try {
    const response = await fetchWithTimeout(`${getApiBaseUrl()}/health`, timeoutMs);
    if (!response.ok) {
      return "unavailable";
    }
    const payload: unknown = await response.json();
    return isApiHealthResponse(payload) ? "connected" : "unavailable";
  } catch {
    return "unavailable";
  }
}

export async function checkDatabaseHealth(
  timeoutMs: number = REQUEST_TIMEOUT_MS,
): Promise<ServiceConnectionState> {
  try {
    const response = await fetchWithTimeout(`${getApiBaseUrl()}/health/db`, timeoutMs);
    if (response.status === 503) {
      return "unavailable";
    }
    if (!response.ok) {
      return "unavailable";
    }
    const payload: unknown = await response.json();
    if (!isDatabaseHealthResponse(payload)) {
      return "unavailable";
    }
    return payload.status === "ok" && payload.database === "connected"
      ? "connected"
      : "unavailable";
  } catch {
    return "unavailable";
  }
}

export async function checkSystemHealth(
  timeoutMs: number = REQUEST_TIMEOUT_MS,
): Promise<SystemHealthSnapshot> {
  const [api, database] = await Promise.all([
    checkApiHealth(timeoutMs),
    checkDatabaseHealth(timeoutMs),
  ]);

  return { api, database };
}
