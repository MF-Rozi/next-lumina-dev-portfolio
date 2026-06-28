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
      dot: "bg-slate-400",
      label: "Checking Server...",
    },
    online: {
      dot: "bg-accent", // Emerald-500 from globals.css
      label: "Online & Tracking",
    },
    offline: {
      dot: "bg-red-500",
      label: "System Offline",
    },
  };

  const current = statusConfig[data.status];

  return (
    <div className="glass-surface flex items-center gap-4 rounded-2xl px-5 py-3 w-fit transition-all duration-300">
      <div className="relative flex h-3 w-3">
        {data.status !== "offline" && (
          <span
            className={cn(
              "absolute inline-flex h-full w-full animate-ping rounded-full opacity-75",
              current.dot
            )}
          />
        )}
        <span
          className={cn(
            "relative inline-flex h-3 w-3 rounded-full",
            current.dot
          )}
        />
      </div>

      <div className="flex flex-col">
        <span className="text-sm font-medium leading-none text-foreground">
          {current.label}
        </span>
        {data.status === "online" && (
          <span className="mt-1 text-xs font-mono text-foreground/60">
            Latency: {data.latency}ms
          </span>
        )}
      </div>
    </div>
  );
}

export default VpsStatusTracker;
