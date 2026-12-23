export type ServiceConnectionState = "checking" | "connected" | "unavailable";

export interface ApiHealthResponse {
  status: "ok";
}

export interface DatabaseHealthResponse {
  status: "ok" | "error";
  database: "connected" | "unavailable";
}

export interface SystemHealthSnapshot {
  api: ServiceConnectionState;
  database: ServiceConnectionState;
}
