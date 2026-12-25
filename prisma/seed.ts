import "dotenv/config";
import argon2 from "argon2";
import { createPrismaClient } from "../src/server/db";

async function main() {
  if (process.env.DEMO_MODE !== "true") {
    throw new Error("Refusing to seed demo accounts unless DEMO_MODE=\"true\".");
  }

  const adminPassword = process.env.SEED_ADMIN_PASSWORD;
  const demoPassword = process.env.SEED_DEMO_PASSWORD;

  if (!adminPassword || !demoPassword) {
    throw new Error(
      "SEED_ADMIN_PASSWORD and SEED_DEMO_PASSWORD must be set in .env before running prisma/seed.ts."
    );
  }

  const { client, pool } = createPrismaClient(process.env.DIRECT_URL || process.env.DATABASE_URL);

  try {
    const [adminHash, demoHash] = await Promise.all([
      argon2.hash(adminPassword, { type: argon2.argon2id }),
      argon2.hash(demoPassword, { type: argon2.argon2id }),
    ]);

    const demoAccounts = [
      {
        email: "admin@example.com",
        name: "Kavita Nair",
        passwordHash: adminHash,
        role: "ADMIN" as const,
        orgName: null,
        orgStatus: null,
        orgNotes: null,
      },
      {
        email: "organizer@example.com",
        name: "PulseLabs Events",
        passwordHash: demoHash,
        role: "ORGANIZER" as const,
        orgName: "PulseLabs Events",
        orgStatus: "APPROVED" as const,
        orgNotes: null,
      },
      {
        email: "aarav.sharma@example.com",
        name: "Aarav Sharma",
        passwordHash: demoHash,
        role: "ATTENDEE" as const,
        orgName: null,
        orgStatus: null,
        orgNotes: null,
      },
      {
        email: "hello@example.com",
        name: "StageCraft Live",
        passwordHash: demoHash,
        role: "ORGANIZER" as const,
        orgName: "StageCraft Live",
        orgStatus: "PENDING_APPROVAL" as const,
        orgNotes: "Live music & indie venue collective in Pune & Mumbai.",
      },
    ];

    for (const account of demoAccounts) {
      await client.user.upsert({
        where: { email: account.email },
        update: {
          name: account.name,
          passwordHash: account.passwordHash,
          role: account.role,
          orgName: account.orgName,
          orgStatus: account.orgStatus,
          orgNotes: account.orgNotes,
          isDemo: true,
        },
        create: {
          email: account.email,
          name: account.name,
          passwordHash: account.passwordHash,
          role: account.role,
          orgName: account.orgName,
          orgStatus: account.orgStatus,
          orgNotes: account.orgNotes,
          isDemo: true,
        },
      });
    }

    console.log("Day 1 demo auth accounts seeded:", demoAccounts.map((a) => a.email).join(", "));
  } finally {
    await client.$disconnect();
    await pool.end();
  }
}

main().catch((err) => {
  console.error("Seed failed:", err instanceof Error ? err.message : err);
  process.exit(1);
});
