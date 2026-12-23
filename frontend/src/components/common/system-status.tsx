"use client";

import { useCallback, useEffect, useState } from "react";

import { checkSystemHealth } from "@/services/health";
import type { ServiceConnectionState, SystemHealthSnapshot } from "@/types/health";

const INITIAL_STATUS: SystemHealthSnapshot = {
  api: "checking",
  database: "checking",
};

function statusLabelClass(state: ServiceConnectionState): string {
  switch (state) {
    case "connected":
      return "font-semibold text-emerald-700";
    case "unavailable":
      return "font-semibold text-red-700";
    case "checking":
      return "font-semibold text-slate-600";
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
    <main className="min-h-screen bg-slate-50 px-4 py-12 text-slate-900 sm:px-6">
      <section className="mx-auto w-full max-w-md rounded-lg border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <header className="border-b border-slate-200 pb-4">
          <h1 className="text-2xl font-bold tracking-tight">IPTrack</h1>
          <p className="mt-1 text-sm text-slate-600">System status</p>
        </header>

        <dl className="mt-6 space-y-4">
          <div className="flex items-center justify-between gap-4 rounded-md border border-slate-200 px-4 py-3">
            <dt className="text-sm font-medium text-slate-700">API</dt>
            <dd className={`text-sm ${statusLabelClass(status.api)}`} aria-live="polite">
              {status.api}
            </dd>
          </div>

          <div className="flex items-center justify-between gap-4 rounded-md border border-slate-200 px-4 py-3">
            <dt className="text-sm font-medium text-slate-700">Database</dt>
            <dd className={`text-sm ${statusLabelClass(status.database)}`} aria-live="polite">
              {status.database}
            </dd>
          </div>
        </dl>

        <button
          type="button"
          onClick={runChecks}
          disabled={isChecking}
          className="mt-6 w-full rounded-md border border-slate-300 bg-slate-900 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isChecking ? "Checking..." : "Retry"}
        </button>
      </section>
    </main>
  );
}
