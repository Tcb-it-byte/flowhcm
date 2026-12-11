import type { User } from "@prisma/client";
import { afterAll, beforeAll, beforeEach, describe, expect, it, vi } from "vitest";
import { AccountAccessError, createAuthTokenRecord, setPasswordWithToken } from "@/lib/auth/account-access";
import { hashAuthToken, hashSessionToken } from "@/lib/auth/tokens";
import { prisma } from "@/lib/db";
import { getPermissions } from "@/lib/rbac";
import {
  createHr,
  hrTesting,
  rejectRequest,
  saveHrPermissionOverrides,
  setHrActive,
} from "@/server/services/hr";
import { HR_PERMISSION_GROUPS, groupIsEnabled } from "@/lib/hr-permissions";

const state = vi.hoisted(() => ({
  user: null as User | null,
}));

vi.mock("next/headers", () => ({
  cookies: async () => ({
    get: () => undefined,
    set: () => undefined,
    delete: () => undefined,
  }),
  headers: async () => ({
    get: (name: string) => (name === "origin" ? "http://localhost:3000" : null),
  }),
}));

vi.mock("@/lib/auth/session", async () => {
  const actual = await vi.importActual<typeof import("@/lib/auth/session")>(
    "@/lib/auth/session",
  );
  return {
    ...actual,
    requireUser: async () => {
      if (!state.user) throw new Error("test actor missing");
      return state.user;
    },
  };
});

const DOMAIN = "@hr-test.invalid";

function email(label: string) {
  return `${label}-${Date.now()}-${Math.random().toString(16).slice(2)}${DOMAIN}`;
}

async function cleanup() {
  const users = await prisma.user.findMany({
    where: { email: { endsWith: DOMAIN } },
    select: { id: true },
  });
  const ids = users.map((user) => user.id);
  if (ids.length) {
    await prisma.auditLog.deleteMany({ where: { userId: { in: ids } } });
  }
  await prisma.hrAccountRequest.deleteMany({ where: { email: { endsWith: DOMAIN } } });
  if (ids.length) {
    await prisma.user.deleteMany({ where: { id: { in: ids } } });
  }
}

describe("HR management", () => {
  let departmentId = "";
  let designationId = "";
  let financeDepartmentId = "";
  let directorDesignationId = "";

  beforeAll(async () => {
    await cleanup();
    const admin = await prisma.user.findFirst({
      where: {
        tenant: { name: "Crescent Builders" },
        userRoles: { some: { role: { name: "Super Admin" } } },
      },
    });
    if (!admin) throw new Error("Seed the database before running HR tests.");
    state.user = admin;

    const department = await prisma.department.findFirst({
      where: { tenantId: admin.tenantId, name: "Human Resources" },
    });
    const designation = await prisma.designation.findFirst({
      where: { name: "HR Manager", departmentId: department?.id },
    });
    const finance = await prisma.department.findFirst({
      where: { tenantId: admin.tenantId, name: "Finance & Accounting" },
    });
    const director = await prisma.designation.findFirst({
      where: { name: "Director", department: { name: "Management" } },
    });
    if (!department || !designation || !finance || !director) {
      throw new Error("Seed departments and designations before running HR tests.");
    }
    departmentId = department.id;
    designationId = designation.id;
    financeDepartmentId = finance.id;
    directorDesignationId = director.id;
  });

  beforeEach(() => {
    hrTesting.failBeforeEmployeeCreate = false;
  });

  afterAll(async () => {
    hrTesting.failBeforeEmployeeCreate = false;
    await cleanup();
    await prisma.$disconnect();
  });

  function input(address: string, overrides?: { departmentId?: string; designationId?: string }) {
    return {
      firstName: "Test",
      lastName: "User",
      email: address,
      loginEmail: address,
      phone: "+92 300 0000000",
      departmentId: overrides?.departmentId ?? departmentId,
      designationId: overrides?.designationId ?? designationId,
      joinDate: "2026-01-15",
      employmentStatus: "Full-time",
    };
  }

  it("rolls back the user when employee creation fails", async () => {
    const address = email("rollback");
    hrTesting.failBeforeEmployeeCreate = true;
    await expect(createHr(input(address))).rejects.toThrow("Employee failed");
    expect(await prisma.user.findFirst({ where: { email: address } })).toBeNull();
    expect(
      await prisma.employee.count({ where: { user: { email: address } } }),
    ).toBe(0);
  });

  it("rejects a duplicate email", async () => {
    const address = email("duplicate");
    const created = await createHr(input(address));
    expect(created.employeeNo).toMatch(/^HR-\d{3}$/);
    expect(created.inviteUrl.startsWith("http://localhost:3000/invite/")).toBe(true);

    await expect(createHr(input(address))).rejects.toMatchObject({
      code: "DUPLICATE_EMAIL",
    });
    expect(await prisma.user.count({ where: { email: address } })).toBe(1);
  });

  it("resolves role permissions with granted and denied overrides", async () => {
    const admin = state.user;
    if (!admin) throw new Error("missing admin");
    const hrRole = await prisma.role.findFirst({
      where: { tenantId: admin.tenantId, name: "HR" },
    });
    const reports = await prisma.permission.findUnique({
      where: { key: "payroll.reports.view" },
    });
    const leaveApprove = await prisma.permission.findUnique({
      where: { key: "leave.approve" },
    });
    if (!hrRole || !reports || !leaveApprove) throw new Error("missing role permissions");

    const address = email("perms");
    const user = await prisma.user.create({
      data: {
        tenantId: admin.tenantId,
        email: address,
        name: "Perm User",
        passwordHash: "unusable",
        status: "ACTIVE",
      },
    });
    await prisma.userRole.create({
      data: { tenantId: admin.tenantId, userId: user.id, roleId: hrRole.id },
    });
    await prisma.userPermissionOverride.createMany({
      data: [
        {
          tenantId: admin.tenantId,
          userId: user.id,
          permissionId: reports.id,
          granted: true,
        },
        {
          tenantId: admin.tenantId,
          userId: user.id,
          permissionId: leaveApprove.id,
          granted: false,
        },
      ],
    });

    const keys = await getPermissions(user.id);
    expect(keys).toContain("payroll.reports.view");
    expect(keys).toContain("employee.view");
    expect(keys).toContain("leave.view");
    expect(keys).not.toContain("leave.approve");
    expect(keys).not.toContain("payroll.generate");
  });

  it("writes permission overrides only where they differ from the HR role", async () => {
    const created = await createHr(input(email("override")));
    const effective = new Set(await getPermissions(created.userId));
    const groups = Object.fromEntries(
      HR_PERMISSION_GROUPS.map((group) => [
        group.id,
        groupIsEnabled(group.keys, effective),
      ]),
    );
    groups["view-payroll-reports"] = true;

    await saveHrPermissionOverrides({
      employeeId: created.employeeId,
      groups,
    });

    const overrides = await prisma.userPermissionOverride.findMany({
      where: { userId: created.userId },
      include: { permission: true },
    });
    expect(overrides.map((row) => `${row.permission.key}:${row.granted}`)).toEqual([
      "payroll.reports.view:true",
    ]);
  });

  it("accepts an invite token once and rejects an expired token", async () => {
    const admin = state.user;
    if (!admin) throw new Error("missing admin");
    const address = email("invite");
    const user = await prisma.user.create({
      data: {
        tenantId: admin.tenantId,
        email: address,
        name: "Invite User",
        passwordHash: "unusable",
        status: "ACTIVE",
      },
    });
    await prisma.session.create({
      data: {
        tenantId: admin.tenantId,
        userId: user.id,
        tokenHash: hashSessionToken(`session-${address}`),
        expiresAt: new Date(Date.now() + 60_000),
      },
    });

    const issued = await createAuthTokenRecord(prisma, {
      tenantId: admin.tenantId,
      userId: user.id,
      purpose: "INVITE",
    });
    await setPasswordWithToken(issued.token, "NewPassword1");

    const used = await prisma.authToken.findUnique({
      where: { tokenHash: hashAuthToken(issued.token) },
    });
    expect(used?.usedAt).toBeTruthy();
    await expect(setPasswordWithToken(issued.token, "NewPassword1")).rejects.toBeInstanceOf(
      AccountAccessError,
    );
    const session = await prisma.session.findFirst({ where: { userId: user.id } });
    expect(session?.revokedAt).not.toBeNull();

    const expired = await createAuthTokenRecord(prisma, {
      tenantId: admin.tenantId,
      userId: user.id,
      purpose: "RESET",
    });
    await prisma.authToken.update({
      where: { tokenHash: hashAuthToken(expired.token) },
      data: { expiresAt: new Date(Date.now() - 1000) },
    });
    await expect(setPasswordWithToken(expired.token, "NewPassword1")).rejects.toBeInstanceOf(
      AccountAccessError,
    );
    const expiredRow = await prisma.authToken.findUnique({
      where: { tokenHash: hashAuthToken(expired.token) },
    });
    expect(expiredRow?.usedAt).toBeNull();
  });

  it("revokes sessions when an HR account is deactivated", async () => {
    const created = await createHr(input(email("deactivate")));
    await prisma.session.create({
      data: {
        tenantId: state.user!.tenantId,
        userId: created.userId,
        tokenHash: hashSessionToken(`deactivate-${created.userId}`),
        expiresAt: new Date(Date.now() + 60_000),
      },
    });

    await setHrActive({
      employeeId: created.employeeId,
      active: false,
      confirm: true,
    });

    const user = await prisma.user.findUnique({ where: { id: created.userId } });
    const session = await prisma.session.findFirst({ where: { userId: created.userId } });
    expect(user?.status).toBe("INACTIVE");
    expect(session?.revokedAt).not.toBeNull();
  });

  it("refuses to deactivate a Super Admin", async () => {
    const admin = state.user;
    if (!admin) throw new Error("missing admin");
    const created = await createHr(input(email("super")));
    const role = await prisma.role.findFirst({
      where: { tenantId: admin.tenantId, name: "Super Admin" },
    });
    if (!role) throw new Error("missing super admin role");
    await prisma.userRole.create({
      data: {
        tenantId: admin.tenantId,
        userId: created.userId,
        roleId: role.id,
      },
    });

    await expect(
      setHrActive({
        employeeId: created.employeeId,
        active: false,
        confirm: true,
      }),
    ).rejects.toMatchObject({ code: "SUPER_ADMIN" });

    const user = await prisma.user.findUnique({ where: { id: created.userId } });
    expect(user?.status).toBe("ACTIVE");
  });

  it("rejects a designation that belongs to another department", async () => {
    const address = email("mismatch");
    await expect(
      createHr(
        input(address, {
          departmentId: financeDepartmentId,
          designationId: directorDesignationId,
        }),
      ),
    ).rejects.toMatchObject({ code: "DESIGNATION_MISMATCH" });
    expect(await prisma.user.findFirst({ where: { email: address } })).toBeNull();
  });

  it("rejects an HR account request without a reason", async () => {
    const admin = state.user;
    if (!admin) throw new Error("missing admin");
    const request = await prisma.hrAccountRequest.create({
      data: {
        tenantId: admin.tenantId,
        requestedByUserId: admin.id,
        firstName: "No",
        lastName: "Reason",
        email: email("reject"),
        status: "PENDING",
      },
    });

    await expect(
      rejectRequest({ requestId: request.id, reason: "   " }),
    ).rejects.toMatchObject({ code: "VALIDATION" });

    const fresh = await prisma.hrAccountRequest.findUnique({ where: { id: request.id } });
    expect(fresh?.status).toBe("PENDING");
    expect(fresh?.decisionReason).toBeNull();
  });
});
