"use client";

import { StatusBadge, type StatusBadgeTone } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { StandardCard } from "@/components/ui/card";
import { checkSystemHealth } from "@/services/health";
import type {
  ServiceConnectionState,
  SystemHealthSnapshot,
} from "@/types/health";
import { useCallback, useEffect, useState } from "react";

const INITIAL_STATUS: SystemHealthSnapshot = {
  api: "checking",
  database: "checking",
};

function badgeToneForState(state: ServiceConnectionState): StatusBadgeTone {
  switch (state) {
    case "connected":
      return "success";
    case "unavailable":
      return "danger";
    case "checking":
      return "neutral";
  }
}

export function SystemStatus() {
  const [status, setStatus] = useState<SystemHealthSnapshot>(INITIAL_STATUS);
  const [isChecking, setIsChecking] = useState<boolean>(true);

  const runChecks = useCallback(async () => {
    setIsChecking(true);
    setStatus(INITIAL_STATUS);

    const snapshot = await checkSystemHealth();
    setStatus(snapshot);
    setIsChecking(false);
  }, []);

  useEffect(() => {
    let active = true;

    checkSystemHealth().then((snapshot) => {
      if (!active) {
        return;
      }
      setStatus(snapshot);
      setIsChecking(false);
    });

    return () => {
      active = false;
    };
  }, []);

  return (
    <main className="min-h-screen bg-canvas px-4 py-12 text-text-primary sm:px-6">
      <StandardCard className="mx-auto w-full max-w-md p-6 sm:p-8">
        <header className="border-b border-border pb-4">
          <h1 className="text-2xl font-bold tracking-tight text-text-primary">
            IPTrack
          </h1>
          <p className="mt-1 text-sm text-text-secondary">System status</p>
        </header>

        <dl className="mt-6 space-y-3">
          <div className="flex items-center justify-between gap-4 rounded-control border border-border bg-surface px-4 py-3">
            <dt className="text-sm font-medium text-text-primary">API</dt>
            <dd aria-live="polite">
              <StatusBadge tone={badgeToneForState(status.api)}>
                {status.api}
              </StatusBadge>
            </dd>
          </div>

          <div className="flex items-center justify-between gap-4 rounded-control border border-border bg-surface px-4 py-3">
            <dt className="text-sm font-medium text-text-primary">Database</dt>
            <dd aria-live="polite">
              <StatusBadge tone={badgeToneForState(status.database)}>
                {status.database}
              </StatusBadge>
            </dd>
          </div>
        </dl>

        <Button
          type="button"
          variant="primary"
          onClick={runChecks}
          disabled={isChecking}
          className="mt-6 w-full"
        >
          {isChecking ? "Checking..." : "Retry"}
        </Button>
      </StandardCard>
    </main>
  );
}
