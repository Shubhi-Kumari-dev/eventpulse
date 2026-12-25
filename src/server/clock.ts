/**
 * Returns the current timestamp, applying CLOCK_OFFSET_MS only when DEMO_MODE is "true".
 * Tests inject explicit `Date` instances directly into services when verifying boundaries.
 */
export function now(overrideNow?: Date): Date {
  if (overrideNow) {
    return overrideNow;
  }

  let offsetMs = 0;
  if (process.env.DEMO_MODE === "true" && process.env.CLOCK_OFFSET_MS) {
    const parsed = Number(process.env.CLOCK_OFFSET_MS);
    if (Number.isFinite(parsed)) {
      offsetMs = parsed;
    }
  }

  return new Date(Date.now() + offsetMs);
}
