import { cache } from "react";
import { prisma } from "@/lib/db";

export class ForbiddenError extends Error {
  readonly status = 403;

  constructor(message = "Forbidden") {
    super(message);
    this.name = "ForbiddenError";
  }
}

export class LastSuperAdminError extends Error {
  constructor(message = "Cannot modify the last active Super Admin.") {
    super(message);
    this.name = "LastSuperAdminError";
  }
}

export function resolvePermissionKeys(
  roleKeys: Iterable<string>,
  overrides: Iterable<{ key: string; granted: boolean }>,
): string[] {
  const keys = new Set(roleKeys);
  for (const override of overrides) {
    if (override.granted) keys.add(override.key);
    else keys.delete(override.key);
  }
  return Array.from(keys).sort();
}

export const getPermissions = cache(async (userId: string): Promise<string[]> => {
  const [rows, overrides] = await Promise.all([
    prisma.rolePermission.findMany({
      where: {
        role: {
          userRoles: {
            some: { userId },
          },
        },
      },
      select: {
        permission: {
          select: { key: true },
        },
      },
    }),
    prisma.userPermissionOverride.findMany({
      where: { userId },
      select: {
        granted: true,
        permission: { select: { key: true } },
      },
    }),
  ]);

  return resolvePermissionKeys(
    rows.map((row) => row.permission.key),
    overrides.map((override) => ({
      key: override.permission.key,
      granted: override.granted,
    })),
  );
});

export async function requirePermission(userId: string, key: string) {
  const permissions = await getPermissions(userId);
  if (!permissions.includes(key)) {
    throw new ForbiddenError();
  }
}

type PrismaLike = {
  userRole: {
    count: (args: {
      where: {
        role: { tenantId: string; name: string };
        user: { status: "ACTIVE" };
      };
    }) => Promise<number>;
    findFirst: (args: {
      where: {
        userId: string;
        role: { name: string };
      };
      select: { role: { select: { tenantId: true } } };
    }) => Promise<{ role: { tenantId: string } } | null>;
  };
};

export async function assertNotLastSuperAdmin(
  userId: string,
  client: PrismaLike = prisma,
) {
  const membership = await client.userRole.findFirst({
    where: {
      userId,
      role: { name: "Super Admin" },
    },
    select: {
      role: { select: { tenantId: true } },
    },
  });

  if (!membership) return;

  const activeSuperAdmins = await client.userRole.count({
    where: {
      role: {
        tenantId: membership.role.tenantId,
        name: "Super Admin",
      },
      user: {
        status: "ACTIVE",
      },
    },
  });

  if (activeSuperAdmins <= 1) {
    throw new LastSuperAdminError();
  }
}

export function forbiddenActionResult() {
  return { ok: false as const, error: "Forbidden" as const };
}
