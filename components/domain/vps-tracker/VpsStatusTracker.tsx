"use client";

import * as React from "react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

type Status = "online" | "offline" | "checking";

interface StatusData {
  status: Status;
  latency: number;
}

/**
 * Domain UI Layer: VPS Status Tracker
 * A client component that polls the API and renders the server status.
 */
export function VpsStatusTracker() {
  const [data, setData] = React.useState<StatusData>({
    status: "checking",
    latency: 0,
  });

  const fetchStatus = React.useCallback(async () => {
    try {
      const response = await fetch("/api/vps-status");
      if (!response.ok) throw new Error("API Error");
      const result = await response.json();
      setData(result);
    } catch {
      setData({ status: "offline", latency: 0 });
    }
  }, []);

  React.useEffect(() => {
    // Initial fetch deferred to avoid synchronous setState inside the render effect loop
    const timer = setTimeout(() => {
      fetchStatus();
    }, 0);

    // Set up polling every 30 seconds
    const interval = setInterval(fetchStatus, 30000);

    return () => {
      clearTimeout(timer);
      clearInterval(interval);
    };
  }, [fetchStatus]);

  const statusConfig = {
    checking: {
      dot: "bg-muted",
      label: "Checking server",
    },
    online: {
      dot: "bg-accent",
      label: "Online",
    },
    offline: {
      dot: "bg-red-500",
      label: "Offline",
    },
  };

  const current = statusConfig[data.status];

  return (
    <div className="hairline flex w-fit items-center gap-3 rounded-md px-4 py-2.5">
      <span className="relative flex h-2 w-2">
        {data.status !== "offline" && (
          <span
            className={cn(
              "pulse-dot absolute inline-flex h-full w-full rounded-full",
              current.dot
            )}
          />
        )}
        <span
          className={cn(
            "relative inline-flex h-2 w-2 rounded-full",
            current.dot
          )}
        />
      </span>

      <span className="data-label">{current.label}</span>

      {data.status === "online" && (
        <>
          <span className="h-3 w-px bg-line" aria-hidden="true" />
          <span className="data-value text-xs">{data.latency}ms</span>
        </>
      )}
    </div>
  );
}

export default VpsStatusTracker;
