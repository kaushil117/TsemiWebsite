import { PrismaNeon } from "@prisma/adapter-neon"
import { PrismaClient } from "../generated/prisma/client"

const globalDatabase = globalThis as typeof globalThis & { embeddyDb?: PrismaClient }

export function getDatabase() {
  const connectionString = process.env.DATABASE_URL
  if (!connectionString) throw new Error("DATABASE_URL is missing")

  globalDatabase.embeddyDb ??= new PrismaClient({
    adapter: new PrismaNeon({ connectionString }),
  })
  return globalDatabase.embeddyDb
}
