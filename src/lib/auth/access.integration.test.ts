import { afterAll, beforeAll, describe, expect, it, vi } from "vitest";
import bcrypt from "bcryptjs";
import { loginAction } from "@/lib/auth/login";
import { requireUser } from "@/lib/auth/session";
import { createSessionToken, hashSessionToken } from "@/lib/auth/tokens";
import { prisma } from "@/lib/db";

const jar = vi.hoisted(() => ({
  token: undefined as string | undefined,
  deleted: false,
}));

vi.mock("next/headers", () => ({
  cookies: async () => ({
    get: (name: string) => {
      if (name !== "hrms_session" || !jar.token) return undefined;
      return { value: jar.token };
    },
    set: () => undefined,
    delete: () => {
      jar.deleted = true;
      jar.token = undefined;
    },
  }),
  headers: async () => ({
    get: () => null,
  }),
}));

vi.mock("next/navigation", () => ({
  redirect: (path: string) => {
    throw new Error(`REDIRECT ${path}`);
  },
}));

const DOMAIN = "@auth-test.invalid";

function email(label: string) {
  return `${label}-${Date.now()}-${Math.random().toString(16).slice(2)}${DOMAIN}`;
}

async function cleanup() {
  const users = await prisma.user.findMany({
    where: { email: { endsWith: DOMAIN } },
    select: { id: true },
  });
  const ids = users.map((user) => user.id);
  if (!ids.length) return;
  await prisma.auditLog.deleteMany({ where: { userId: { in: ids } } });
  await prisma.user.deleteMany({ where: { id: { in: ids } } });
}

describe("super admin access", () => {
  beforeAll(async () => {
    await cleanup();
  });

  afterAll(async () => {
    await cleanup();
    await prisma.$disconnect();
  });

  it("rejects a non-super-admin login with the generic error", async () => {
    const tenant = await prisma.tenant.findFirst({
      where: { name: "Crescent Builders" },
      orderBy: { createdAt: "asc" },
    });
    const hrRole = tenant
      ? await prisma.role.findFirst({ where: { tenantId: tenant.id, name: "HR" } })
      : null;
    if (!tenant || !hrRole) throw new Error("Seed the database before running auth tests.");

    const address = email("login");
    const password = "PortalPass1";
    const user = await prisma.user.create({
      data: {
        tenantId: tenant.id,
        email: address,
        name: "HR Login",
        passwordHash: await bcrypt.hash(password, 12),
        status: "ACTIVE",
      },
    });
    await prisma.userRole.create({
      data: { tenantId: tenant.id, userId: user.id, roleId: hrRole.id },
    });

    const formData = new FormData();
    formData.set("email", address);
    formData.set("password", password);
    const result = await loginAction({}, formData);

    expect(result).toEqual({ error: "Incorrect email or password." });
    expect(await prisma.session.count({ where: { userId: user.id } })).toBe(0);
    const audit = await prisma.auditLog.findFirst({
      where: { userId: user.id, action: "LOGIN_FAILED" },
      orderBy: { createdAt: "desc" },
    });
    expect(audit?.result).toBe("FAILURE");
    const fresh = await prisma.user.findUnique({ where: { id: user.id } });
    expect(fresh?.failedLogins).toBe(0);
  });

  it("destroys the session when the signed-in user is not a Super Admin", async () => {
    const tenant = await prisma.tenant.findFirst({
      where: { name: "Crescent Builders" },
    });
    const hrRole = tenant
      ? await prisma.role.findFirst({ where: { tenantId: tenant.id, name: "HR" } })
      : null;
    if (!tenant || !hrRole) throw new Error("Seed the database before running auth tests.");

    const address = email("session");
    const user = await prisma.user.create({
      data: {
        tenantId: tenant.id,
        email: address,
        name: "HR Session",
        passwordHash: "unusable",
        status: "ACTIVE",
      },
    });
    await prisma.userRole.create({
      data: { tenantId: tenant.id, userId: user.id, roleId: hrRole.id },
    });

    const token = createSessionToken();
    jar.token = token;
    jar.deleted = false;
    await prisma.session.create({
      data: {
        tenantId: tenant.id,
        userId: user.id,
        tokenHash: hashSessionToken(token),
        expiresAt: new Date(Date.now() + 60_000),
      },
    });

    await expect(requireUser()).rejects.toThrow("REDIRECT /super-admin/login");
    const session = await prisma.session.findFirst({ where: { userId: user.id } });
    expect(session?.revokedAt).not.toBeNull();
    expect(jar.deleted).toBe(true);
  });
});
