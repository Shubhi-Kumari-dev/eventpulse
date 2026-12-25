import type { PrismaClient } from "@/generated/prisma/client";
import { now as clockNow } from "@/server/clock";
import { db } from "@/server/db";
import { AppError } from "@/server/errors";

export interface RateLimitOptions {
  key: string;
  limit: number;
  windowMs: number;
  currentTime?: Date;
  client?: PrismaClient;
}

/**
 * Atomic PostgreSQL RateLimit upsert: resets expired windows or increments in one statement.
 * Throws 429 RATE_LIMITED when count exceeds `limit`.
 */
export async function checkRateLimit({
  key,
  limit,
  windowMs,
  currentTime,
  client = db,
}: RateLimitOptions): Promise<{ count: number; resetAt: Date }> {
  const now = clockNow(currentTime);
  const nextResetAt = new Date(now.getTime() + windowMs);

  const rows = await client.$queryRaw<Array<{ count: number; resetAt: Date }>>`
    INSERT INTO "RateLimit" ("key", "count", "resetAt")
    VALUES (${key}, 1, ${nextResetAt})
    ON CONFLICT ("key") DO UPDATE
    SET
      "count" = CASE
        WHEN "RateLimit"."resetAt" <= ${now} THEN 1
        ELSE "RateLimit"."count" + 1
      END,
      "resetAt" = CASE
        WHEN "RateLimit"."resetAt" <= ${now} THEN ${nextResetAt}
        ELSE "RateLimit"."resetAt"
      END
    RETURNING "count", "resetAt"
  `;

  const row = rows[0];
  if (!row) {
    throw new AppError(500, "VALIDATION", "Rate limit check failed.");
  }

  if (row.count > limit) {
    throw new AppError(
      429,
      "RATE_LIMITED",
      "Too many attempts. Please wait a few minutes and try again."
    );
  }

  return row;
}
