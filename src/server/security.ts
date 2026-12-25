import { AppError } from "@/server/errors";

/**
 * Enforces same-origin on state-changing API requests (Section 8).
 * If Origin is present, its host must match Host / X-Forwarded-Host.
 * If Sec-Fetch-Site is cross-site, reject immediately.
 */
export function assertSameOrigin(request: Request): void {
  const secFetchSite = request.headers.get("sec-fetch-site");
  if (secFetchSite && secFetchSite.toLowerCase() === "cross-site") {
    throw new AppError(403, "FORBIDDEN", "Cross-site requests are not allowed.");
  }

  const origin = request.headers.get("origin");
  if (!origin) {
    return;
  }

  let originHost: string;
  try {
    originHost = new URL(origin).host.toLowerCase();
  } catch {
    throw new AppError(403, "FORBIDDEN", "Invalid Origin header.");
  }

  const forwardedHost = request.headers.get("x-forwarded-host");
  const host = (forwardedHost || request.headers.get("host") || "").split(",")[0].trim().toLowerCase();

  if (!host || originHost !== host) {
    throw new AppError(403, "FORBIDDEN", "Origin mismatch.");
  }
}

export function getClientAddress(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0].trim();
  }
  return request.headers.get("x-real-ip")?.trim() || "local";
}
