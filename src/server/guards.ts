import type { PrismaClient, Role } from "@/generated/prisma/client";
import { db } from "@/server/db";
import { AppError } from "@/server/errors";
import {
  extractTokenFromCookieHeader,
  getRawSessionTokenFromCookies,
  resolveSessionFromToken,
} from "@/server/session";

export type ResolvedPrincipal = NonNullable<Awaited<ReturnType<typeof resolveSessionFromToken>>>;
export type UserPrincipal = Extract<ResolvedPrincipal, { type: "USER" }>;
export type DoorPrincipal = Extract<ResolvedPrincipal, { type: "DOOR_STAFF" }>;

export async function getPrincipalFromRequest(
  request?: Request,
  client: PrismaClient = db,
  currentTime?: Date
): Promise<ResolvedPrincipal | null> {
  const rawToken = request
    ? extractTokenFromCookieHeader(request.headers.get("cookie"))
    : await getRawSessionTokenFromCookies();

  return resolveSessionFromToken(rawToken, client, currentTime);
}

export async function requireSignedInUser(
  request?: Request,
  client: PrismaClient = db,
  currentTime?: Date
): Promise<UserPrincipal> {
  const principal = await getPrincipalFromRequest(request, client, currentTime);
  if (!principal || principal.type !== "USER") {
    throw new AppError(401, "UNAUTHENTICATED", "Sign in required.");
  }
  return principal;
}

export async function requireRole(
  allowedRoles: Role[],
  request?: Request,
  client: PrismaClient = db,
  currentTime?: Date
): Promise<UserPrincipal> {
  const principal = await requireSignedInUser(request, client, currentTime);
  if (!allowedRoles.includes(principal.user.role)) {
    throw new AppError(403, "FORBIDDEN", "You do not have permission to perform this action.");
  }
  return principal;
}

export async function requireApprovedOrganizer(
  request?: Request,
  client: PrismaClient = db,
  currentTime?: Date
): Promise<UserPrincipal> {
  const principal = await requireSignedInUser(request, client, currentTime);
  const { user } = principal;

  if (user.role === "ORGANIZER" && user.orgStatus === "PENDING_APPROVAL") {
    throw new AppError(
      403,
      "ORG_PENDING",
      "Your organizer account is pending Admin approval."
    );
  }

  if (user.role !== "ORGANIZER" || user.orgStatus !== "APPROVED") {
    throw new AppError(
      403,
      "FORBIDDEN",
      "Approved organizer access is required."
    );
  }

  return principal;
}

export async function requireAdmin(
  request?: Request,
  client: PrismaClient = db,
  currentTime?: Date
): Promise<UserPrincipal> {
  return requireRole(["ADMIN"], request, client, currentTime);
}

export async function requireDoorSession(
  eventId?: string,
  request?: Request,
  client: PrismaClient = db,
  currentTime?: Date
): Promise<DoorPrincipal> {
  const principal = await getPrincipalFromRequest(request, client, currentTime);
  if (!principal || principal.type !== "DOOR_STAFF") {
    throw new AppError(401, "UNAUTHENTICATED", "Door staff sign-in required.");
  }
  if (eventId && principal.doorAccess.eventId !== eventId) {
    throw new AppError(403, "FORBIDDEN", "Access is limited to the assigned event.");
  }
  return principal;
}
