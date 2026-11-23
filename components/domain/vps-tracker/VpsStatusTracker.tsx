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

export interface VpsStatusTrackerProps {
  className?: string;
  compact?: boolean;
}

/**
 * Domain UI Layer: VPS Status Tracker
 * Polls `/api/vps-status` every 30s and renders server health + latency using
 * semantic theme tokens (`rounded-badge`, `bg-accent`, `bg-danger`, `border-line`).
 */
export function VpsStatusTracker({
  className,
  compact = false,
}: VpsStatusTrackerProps) {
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
    // Initial fetch deferred to satisfy React 19 eslint set-state-in-effect rule
    const timer = setTimeout(() => {
      fetchStatus();
    }, 0);

    const interval = setInterval(fetchStatus, 30000);

    return () => {
      clearTimeout(timer);
      clearInterval(interval);
    };
  }, [fetchStatus]);

  const statusConfig = {
    checking: {
      dot: "bg-muted",
      label: compact ? "VPS: …" : "Checking VPS",
    },
    online: {
      dot: "bg-accent",
      label: "VPS Online",
    },
    offline: {
      dot: "bg-danger",
      label: "VPS Offline",
    },
  };

  const current = statusConfig[data.status];

  return (
    <div
      className={cn(
        "hairline flex w-fit items-center gap-3 rounded-badge bg-surface/50",
        compact ? "px-3 py-1.5" : "px-4 py-2.5",
        className
      )}
    >
      <span className="relative flex h-2 w-2 shrink-0">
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

      <span className="data-label whitespace-nowrap">{current.label}</span>

      {data.status === "online" && (
        <>
          <span className="h-3 w-px bg-line" aria-hidden="true" />
          <span className="data-value text-xs whitespace-nowrap">
            {data.latency}ms
          </span>
        </>
      )}
    </div>
  );
}

export default VpsStatusTracker;
