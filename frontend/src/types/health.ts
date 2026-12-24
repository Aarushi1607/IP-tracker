export type ServiceConnectionState = "checking" | "connected" | "unavailable";

export interface SupabaseAuthHealthResult {
  auth: ServiceConnectionState;
  configured: boolean;
}
