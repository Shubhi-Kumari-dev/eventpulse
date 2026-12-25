import crypto from "node:crypto";
import { cookies } from "next/headers";
import type { PrismaClient } from "@/generated/prisma/client";
import { now as clockNow } from "@/server/clock";
import { db } from "@/server/db";

export function getSessionCookieName(): string {
  return process.env.SESSION_COOKIE_NAME?.trim() || "ep_session";
}

export function getSessionTtlMs(): number {
  const raw = Number(process.env.SESSION_TTL_HOURS ?? "168");
  const hours = Number.isFinite(raw) && raw > 0 ? raw : 168;
  return hours * 60 * 60 * 1000;
}

export function hashSessionToken(rawToken: string): string {
  return crypto.createHash("sha256").update(rawToken).digest("hex");
}

export function generateSessionToken(): string {
  return crypto.randomBytes(32).toString("base64url");
}

export async function createUserSession(
  userId: string,
  client: PrismaClient = db,
  currentTime?: Date
): Promise<{ rawToken: string; expiresAt: Date }> {
  const rawToken = generateSessionToken();
  const tokenHash = hashSessionToken(rawToken);
  const current = clockNow(currentTime);
  const expiresAt = new Date(current.getTime() + getSessionTtlMs());

  await client.session.create({
    data: {
      tokenHash,
      userId,
      expiresAt,
    },
  });

  return { rawToken, expiresAt };
}

export async function deleteSessionByToken(
  rawToken: string,
  client: PrismaClient = db
): Promise<void> {
  if (!rawToken) return;
  await client.session.deleteMany({
    where: { tokenHash: hashSessionToken(rawToken) },
  });
}

export async function resolveSessionFromToken(
  rawToken: string | undefined | null,
  client: PrismaClient = db,
  currentTime?: Date
) {
  if (!rawToken) return null;

  const current = clockNow(currentTime);
  const tokenHash = hashSessionToken(rawToken);

  const session = await client.session.findUnique({
    where: { tokenHash },
    include: {
      user: true,
      doorAccess: {
        include: {
          event: true,
        },
      },
    },
  });

  if (!session || session.expiresAt <= current) {
    return null;
  }

  if (session.user) {
    return {
      type: "USER" as const,
      sessionId: session.id,
      user: {
        id: session.user.id,
        name: session.user.name,
        email: session.user.email,
        role: session.user.role,
        orgName: session.user.orgName,
        orgStatus: session.user.orgStatus,
        orgNotes: session.user.orgNotes,
        phone: session.user.phone,
        preferredCity: session.user.preferredCity,
        isDemo: session.user.isDemo,
        createdAt: session.user.createdAt,
      },
    };
  }

  if (session.doorAccess) {
    const da = session.doorAccess;
    if (da.revokedAt !== null || da.expiresAt <= current || da.event.status !== "PUBLISHED") {
      return null;
    }

    return {
      type: "DOOR_STAFF" as const,
      sessionId: session.id,
      doorAccess: {
        id: da.id,
        eventId: da.eventId,
        staffName: da.staffName,
        gate: da.gate,
        expiresAt: da.expiresAt,
      },
      event: da.event,
    };
  }

  return null;
}

export function buildSessionCookieAttributes(expiresAt: Date) {
  return {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax" as const,
    path: "/",
    expires: expiresAt,
  };
}

export function buildClearedCookieAttributes() {
  return {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax" as const,
    path: "/",
    maxAge: 0,
  };
}

export function extractTokenFromCookieHeader(cookieHeader: string | null): string | null {
  if (!cookieHeader) return null;
  const cookieName = getSessionCookieName();
  const pairs = cookieHeader.split(";");
  for (const pair of pairs) {
    const idx = pair.indexOf("=");
    if (idx === -1) continue;
    const key = pair.slice(0, idx).trim();
    if (key === cookieName) {
      return decodeURIComponent(pair.slice(idx + 1).trim());
    }
  }
  return null;
}

export async function getRawSessionTokenFromCookies(): Promise<string | null> {
  const cookieStore = await cookies();
  return cookieStore.get(getSessionCookieName())?.value ?? null;
}
