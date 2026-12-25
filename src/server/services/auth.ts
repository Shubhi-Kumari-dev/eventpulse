import argon2 from "argon2";
import { z } from "zod";
import { Prisma, type PrismaClient } from "@/generated/prisma/client";
import { db } from "@/server/db";
import { AppError } from "@/server/errors";
import { checkRateLimit } from "@/server/ratelimit";
import { createUserSession, deleteSessionByToken } from "@/server/session";

export const signupSchema = z.object({
  fullName: z.string().trim().min(2, "Full name must be at least 2 characters.").max(100),
  email: z.string().trim().email("Enter a valid email address.").max(254),
  password: z
    .string()
    .min(8, "Password must be at least 8 characters.")
    .max(128, "Password must be at most 128 characters."),
  role: z.enum(["attendee", "organizer"]).default("attendee"),
  orgName: z.string().trim().min(2).max(120).optional(),
  orgNotes: z.string().trim().max(500).optional(),
});

export const loginSchema = z.object({
  email: z.string().trim().email("Enter a valid email address.").max(254),
  password: z.string().min(1, "Password is required.").max(128),
});

export const updateProfileSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters.").max(100).optional(),
  phone: z.string().trim().max(30).nullable().optional(),
  preferredCity: z
    .enum(["Bengaluru", "Mumbai", "Hyderabad", "Pune"])
    .nullable()
    .optional(),
});

// Precomputed dummy argon2id hash so invalid-email logins execute comparable work.
const DUMMY_ARGON2_HASH =
  "$argon2id$v=19$m=65536,t=3,p=4$c2FsdHNhbHRzYWx0c2FsdA$1y6V+u6e3n4B2P1yX8vN2V+5lE0j4X8d/7t2n8L2F8s";

export function normalizeEmail(email: string): string {
  return email.trim().toLowerCase();
}

export async function hashPassword(password: string): Promise<string> {
  return argon2.hash(password, { type: argon2.argon2id });
}

export async function verifyPassword(hash: string, password: string): Promise<boolean> {
  try {
    return await argon2.verify(hash, password);
  } catch {
    return false;
  }
}

export function sanitizeUser<
  T extends {
    id: string;
    name: string;
    email: string;
    role: string;
    orgName: string | null;
    orgStatus: string | null;
    orgNotes: string | null;
    phone: string | null;
    preferredCity: string | null;
    isDemo: boolean;
    createdAt: Date;
  },
>(user: T) {
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
    orgName: user.orgName,
    orgStatus: user.orgStatus,
    orgNotes: user.orgNotes,
    phone: user.phone,
    preferredCity: user.preferredCity,
    isDemo: user.isDemo,
    createdAt: user.createdAt,
  };
}

export async function signupUser(
  rawInput: unknown,
  client: PrismaClient = db,
  currentTime?: Date
) {
  const input = signupSchema.parse(rawInput);
  const email = normalizeEmail(input.email);
  const passwordHash = await hashPassword(input.password);
  const isOrganizer = input.role === "organizer";

  let createdUser;
  try {
    createdUser = await client.user.create({
      data: {
        name: input.fullName,
        email,
        passwordHash,
        role: isOrganizer ? "ORGANIZER" : "ATTENDEE",
        orgName: isOrganizer ? input.orgName || input.fullName : null,
        orgStatus: isOrganizer ? "PENDING_APPROVAL" : null,
        orgNotes: isOrganizer ? input.orgNotes || null : null,
      },
    });
  } catch (err) {
    if (
      err instanceof Prisma.PrismaClientKnownRequestError &&
      err.code === "P2002"
    ) {
      throw new AppError(409, "VALIDATION", "An account with this email already exists.");
    }
    throw err;
  }

  const session = await createUserSession(createdUser.id, client, currentTime);

  return {
    user: sanitizeUser(createdUser),
    sessionToken: session.rawToken,
    expiresAt: session.expiresAt,
  };
}

export interface LoginOptions {
  rawInput: unknown;
  rateLimitKey: string;
  rateLimitMax?: number;
  rateLimitWindowMs?: number;
  client?: PrismaClient;
  currentTime?: Date;
}

export async function loginUser({
  rawInput,
  rateLimitKey,
  rateLimitMax = 10,
  rateLimitWindowMs = 15 * 60 * 1000,
  client = db,
  currentTime,
}: LoginOptions) {
  const input = loginSchema.parse(rawInput);
  const email = normalizeEmail(input.email);

  await checkRateLimit({
    key: `login:${rateLimitKey}:${email}`,
    limit: rateLimitMax,
    windowMs: rateLimitWindowMs,
    currentTime,
    client,
  });

  const user = await client.user.findUnique({ where: { email } });

  let passwordToVerify = input.password;
  if (
    process.env.DEMO_MODE === "true" &&
    input.password === "__DEMO_QUICK_LOGIN__" &&
    user?.isDemo
  ) {
    passwordToVerify =
      user.role === "ADMIN"
        ? process.env.SEED_ADMIN_PASSWORD || ""
        : process.env.SEED_DEMO_PASSWORD || "";
  }

  const isValid = user
    ? await verifyPassword(user.passwordHash, passwordToVerify)
    : await verifyPassword(DUMMY_ARGON2_HASH, input.password).then(() => false);

  if (!user || !isValid) {
    throw new AppError(401, "UNAUTHENTICATED", "Invalid email or password.");
  }

  const session = await createUserSession(user.id, client, currentTime);

  return {
    user: sanitizeUser(user),
    sessionToken: session.rawToken,
    expiresAt: session.expiresAt,
  };
}

export async function logoutSession(
  rawToken: string | null | undefined,
  client: PrismaClient = db
): Promise<void> {
  if (!rawToken) return;
  await deleteSessionByToken(rawToken, client);
}

export async function getCurrentUserProfile(userId: string, client: PrismaClient = db) {
  const user = await client.user.findUnique({ where: { id: userId } });
  if (!user) {
    throw new AppError(404, "NOT_FOUND", "User not found.");
  }
  return sanitizeUser(user);
}

export async function updateCurrentUserProfile(
  userId: string,
  rawInput: unknown,
  client: PrismaClient = db
) {
  const input = updateProfileSchema.parse(rawInput);
  const user = await client.user.update({
    where: { id: userId },
    data: {
      ...(input.name !== undefined ? { name: input.name } : {}),
      ...(input.phone !== undefined ? { phone: input.phone } : {}),
      ...(input.preferredCity !== undefined ? { preferredCity: input.preferredCity } : {}),
    },
  });
  return sanitizeUser(user);
}
