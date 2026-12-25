import "dotenv/config";
import assert from "node:assert/strict";
import { after, before, beforeEach, describe, it } from "node:test";
import { createPrismaClient } from "../src/server/db";
import { AppError, jsonError } from "../src/server/errors";
import { requireApprovedOrganizer } from "../src/server/guards";
import { loginUser, signupUser } from "../src/server/services/auth";
import { getSessionCookieName, hashSessionToken, resolveSessionFromToken } from "../src/server/session";

const testDatabaseUrl = process.env.TEST_DATABASE_URL;
const devDatabaseUrl = process.env.DATABASE_URL;

if (!testDatabaseUrl) {
  throw new Error(
    "TEST_DATABASE_URL must be set in .env before running tests (point to a separate Neon test branch/database)."
  );
}

if (devDatabaseUrl && testDatabaseUrl === devDatabaseUrl) {
  throw new Error(
    "Refusing to run tests because TEST_DATABASE_URL matches DATABASE_URL. Configure a separate test database."
  );
}

const { client: testDb, pool: testPool } = createPrismaClient(testDatabaseUrl);

describe("Day 1 Auth, Sessions, Guards, and Rate Limiting (PostgreSQL)", () => {
  before(async () => {
    await testDb.$connect();
  });

  beforeEach(async () => {
    await testDb.session.deleteMany();
    await testDb.rateLimit.deleteMany();
    await testDb.user.deleteMany();
  });

  after(async () => {
    await testDb.$disconnect();
    await testPool.end();
  });

  it("signup creates a pending organizer with lowercase email and hashed session", async () => {
    const result = await signupUser(
      {
        fullName: "StageCraft Collective",
        email: "Hello+Test@Example.COM",
        password: "StrongPassword123!",
        role: "organizer",
      },
      testDb
    );

    assert.equal(result.user.email, "hello+test@example.com");
    assert.equal(result.user.role, "ORGANIZER");
    assert.equal(result.user.orgStatus, "PENDING_APPROVAL");

    const dbUser = await testDb.user.findUnique({ where: { id: result.user.id } });
    assert.ok(dbUser);
    assert.ok(dbUser.passwordHash.startsWith("$argon2id$"));
    assert.notEqual(dbUser.passwordHash, "StrongPassword123!");
  });

  it("login stores only the hashed session token and resolves the session", async () => {
    await signupUser(
      {
        fullName: "Aarav Sharma",
        email: "aarav.sharma@example.com",
        password: "AttendeePass123!",
        role: "attendee",
      },
      testDb
    );

    const loginResult = await loginUser({
      rawInput: {
        email: "AARAV.SHARMA@example.com",
        password: "AttendeePass123!",
      },
      rateLimitKey: "test-login-session",
      client: testDb,
    });

    const expectedHash = hashSessionToken(loginResult.sessionToken);
    const dbSession = await testDb.session.findUnique({
      where: { tokenHash: expectedHash },
    });

    assert.ok(dbSession);
    assert.notEqual(dbSession.tokenHash, loginResult.sessionToken);

    const resolved = await resolveSessionFromToken(loginResult.sessionToken, testDb);
    assert.ok(resolved);
    assert.equal(resolved.type, "USER");
    assert.equal(resolved.user.email, "aarav.sharma@example.com");
  });

  it("rejects a wrong password with 401 UNAUTHENTICATED", async () => {
    await signupUser(
      {
        fullName: "Aarav Sharma",
        email: "aarav.wrongpass@example.com",
        password: "CorrectPassword123!",
        role: "attendee",
      },
      testDb
    );

    await assert.rejects(
      () =>
        loginUser({
          rawInput: {
            email: "aarav.wrongpass@example.com",
            password: "WrongPassword!",
          },
          rateLimitKey: "test-wrong-password",
          client: testDb,
        }),
      (err: unknown) => err instanceof AppError && err.status === 401 && err.code === "UNAUTHENTICATED"
    );
  });

  it("returns 403 FORBIDDEN when an ATTENDEE accesses an approved-organizer guard", async () => {
    const attendee = await signupUser(
      {
        fullName: "Aarav Sharma",
        email: "attendee.guard@example.com",
        password: "AttendeePass123!",
        role: "attendee",
      },
      testDb
    );

    const request = new Request("http://localhost:3000/api/organizer/events", {
      headers: {
        cookie: `${getSessionCookieName()}=${attendee.sessionToken}`,
      },
    });

    let caught: unknown;
    try {
      await requireApprovedOrganizer(request, testDb);
    } catch (err) {
      caught = err;
    }

    assert.ok(caught instanceof AppError);
    const res = jsonError(caught);
    const body = await res.json();
    assert.equal(res.status, 403);
    assert.equal(body.error.code, "FORBIDDEN");
  });

  it("returns 403 ORG_PENDING when a PENDING_APPROVAL organizer accesses an organizer guard", async () => {
    const pendingOrg = await signupUser(
      {
        fullName: "StageCraft Live",
        email: "pending.guard@example.com",
        password: "OrganizerPass123!",
        role: "organizer",
      },
      testDb
    );

    const request = new Request("http://localhost:3000/api/organizer/events", {
      headers: {
        cookie: `${getSessionCookieName()}=${pendingOrg.sessionToken}`,
      },
    });

    let caught: unknown;
    try {
      await requireApprovedOrganizer(request, testDb);
    } catch (err) {
      caught = err;
    }

    assert.ok(caught instanceof AppError);
    const res = jsonError(caught);
    const body = await res.json();
    assert.equal(res.status, 403);
    assert.equal(body.error.code, "ORG_PENDING");
  });

  it("returns 429 RATE_LIMITED after exceeding login attempt limit in PostgreSQL", async () => {
    await signupUser(
      {
        fullName: "Rate Limit User",
        email: "ratelimit@example.com",
        password: "CorrectPassword123!",
        role: "attendee",
      },
      testDb
    );

    for (let attempt = 1; attempt <= 3; attempt++) {
      await assert.rejects(
        () =>
          loginUser({
            rawInput: { email: "ratelimit@example.com", password: "BadPassword!" },
            rateLimitKey: "test-rl-ip",
            rateLimitMax: 3,
            rateLimitWindowMs: 60_000,
            client: testDb,
          }),
        (err: unknown) => err instanceof AppError && err.status === 401 && err.code === "UNAUTHENTICATED"
      );
    }

    await assert.rejects(
      () =>
        loginUser({
          rawInput: { email: "ratelimit@example.com", password: "CorrectPassword123!" },
          rateLimitKey: "test-rl-ip",
          rateLimitMax: 3,
          rateLimitWindowMs: 60_000,
          client: testDb,
        }),
      (err: unknown) => err instanceof AppError && err.status === 429 && err.code === "RATE_LIMITED"
    );
  });
});
