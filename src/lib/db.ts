import { PrismaClient } from '@prisma/client'

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined
}

// Invalidate stale cache if the cached client is missing newer models
// (e.g. when prisma generate added models while the dev server was running).
const cached = globalForPrisma.prisma as any
if (cached && (!cached.siteSetting || !cached.meatCut)) {
  globalForPrisma.prisma = undefined
}

export const db =
  globalForPrisma.prisma ??
  new PrismaClient({
    // Only log errors, not every query (query logging causes high memory usage)
    log: ['error'],
  })

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = db