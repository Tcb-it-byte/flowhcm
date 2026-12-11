import { PrismaClient } from "@prisma/client";

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

const cached = globalForPrisma.prisma;
const currentModels = cached as
  | {
      userPermissionOverride?: { findMany?: unknown };
      hrAccountRequest?: { findMany?: unknown };
    }
  | undefined;
if (
  currentModels &&
  (typeof currentModels.userPermissionOverride?.findMany !== "function" ||
    typeof currentModels.hrAccountRequest?.findMany !== "function")
) {
  void cached?.$disconnect();
  globalForPrisma.prisma = undefined;
}

export const prisma =
  globalForPrisma.prisma ??
  new PrismaClient({
    log:
      process.env.NODE_ENV === "development"
        ? ["query", "error", "warn"]
        : ["error"],
  });

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}
