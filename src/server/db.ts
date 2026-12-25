import { PrismaPg } from "@prisma/adapter-pg";
import { Pool } from "pg";
import { PrismaClient } from "@/generated/prisma/client";

declare global {
  var __eventpulsePrisma: PrismaClient | undefined;
  var __eventpulsePool: Pool | undefined;
}

export function createPrismaClient(connectionString = process.env.DATABASE_URL) {
  if (!connectionString) {
    throw new Error("DATABASE_URL is not configured.");
  }

  const pool = new Pool({ connectionString });
  const adapter = new PrismaPg(pool);
  const client = new PrismaClient({ adapter });

  return { client, pool };
}

function getSharedPrisma(): PrismaClient {
  if (!globalThis.__eventpulsePrisma) {
    const { client, pool } = createPrismaClient();
    globalThis.__eventpulsePool = pool;
    globalThis.__eventpulsePrisma = client;
  }
  return globalThis.__eventpulsePrisma;
}

export const db: PrismaClient = new Proxy({} as PrismaClient, {
  get(_target, prop, receiver) {
    const instance = getSharedPrisma();
    const value = Reflect.get(instance, prop, receiver);
    return typeof value === "function" ? value.bind(instance) : value;
  },
});
