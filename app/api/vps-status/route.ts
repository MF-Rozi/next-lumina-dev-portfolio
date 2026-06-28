import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

/**
 * Infrastructure Layer: VPS Status API Route
 * Executes a server-side ping/fetch to the target VPS IP.
 */
export async function GET() {
  const targetIp = process.env.VPS_TARGET_IP;

  if (!targetIp) {
    console.error("VPS_TARGET_IP is not defined in environment variables.");
    return NextResponse.json(
      { status: "offline", latency: 0, error: "Configuration Error" },
      { status: 500 }
    );
  }

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 3000); // 3s timeout

  const start = Date.now();

  try {
    const response = await fetch(targetIp, {
      signal: controller.signal,
      cache: "no-store",
      // We use HEAD or a simple GET to check availability
      method: "HEAD", 
    });

    const latency = Date.now() - start;
    clearTimeout(timeoutId);

    if (response.ok || response.status < 500) {
      return NextResponse.json({
        status: "online",
        latency,
      });
    }

    return NextResponse.json({
      status: "offline",
      latency,
    });
  } catch (error) {
    clearTimeout(timeoutId);
    
    const latency = Date.now() - start;
    const isTimeout = error instanceof Error && error.name === "AbortError";

    return NextResponse.json({
      status: "offline",
      latency: isTimeout ? 3000 : latency,
      error: isTimeout ? "Timeout" : "Connection Refused",
    });
  }
}
