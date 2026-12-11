import { randomBytes } from "node:crypto";
import { Prisma } from "@prisma/client";
import { io } from "next/cache";
import bcrypt from "bcryptjs";
import { z } from "zod";
import { writeAudit } from "@/lib/audit";
import { createAuthTokenRecord, inviteUrlFor } from "@/lib/auth/account-access";
import { getRequestMeta, getRequestOrigin } from "@/lib/auth/request";
import { requireUser, revokeAllSessions } from "@/lib/auth/session";
import { prisma } from "@/lib/db";
import {
  formatActivityDate,
  formatJoinedInput,
  formatJoinedLabel,
  formatLastLogin,
  formatRequestedOn,
} from "@/lib/hr-format";
import {
  HR_PERMISSION_GROUPS,
  groupIsEnabled,
  planPermissionOverrides,
} from "@/lib/hr-permissions";
import type {
  HrActivityRow,
  HrListResult,
  HrPermissionToggle,
  HrProfile,
  HrRequestListResult,
  HrStatus,
  OrgDepartment,
  OrgDesignation,
} from "@/lib/hr-types";
import {
  assertNotLastSuperAdmin,
  getPermissions,
  requirePermission,
} from "@/lib/rbac";

const HR_ADMIN = "admin.hr";

function transaction<T>(fn: (tx: Prisma.TransactionClient) => Promise<T>) {
  return prisma.$transaction(fn, { maxWait: 10_000, timeout: 20_000 });
}
const PAGE_SIZE = 10;

export const hrTesting = {
  failBeforeEmployeeCreate: false,
};

export class HrError extends Error {
  readonly fieldErrors?: Record<string, string>;

  constructor(
    message: string,
    readonly code:
      | "DUPLICATE_EMAIL"
      | "DESIGNATION_MISMATCH"
      | "NOT_FOUND"
      | "CONFIRM_REQUIRED"
      | "SUPER_ADMIN"
      | "INVALID_STATUS"
      | "VALIDATION",
    fieldErrors?: Record<string, string>,
  ) {
    super(message);
    this.name = "HrError";
    this.fieldErrors = fieldErrors;
  }
}

const optionalText = z
  .union([z.string(), z.null(), z.undefined()])
  .transform((value) => {
    if (typeof value !== "string") return null;
    const trimmed = value.trim();
    return trimmed.length ? trimmed : null;
  });

const createHrSchema = z
  .object({
    firstName: z.string().trim().min(1, "First name is required."),
    lastName: z.string().trim().min(1, "Last name is required."),
    email: z
      .string()
      .trim()
      .email("Enter a valid email.")
      .transform((value) => value.toLowerCase()),
    loginEmail: optionalText,
    phone: optionalText,
    departmentId: z.string().trim().min(1, "Department is required."),
    designationId: z.string().trim().min(1, "Designation is required."),
    joinDate: z.string().trim().min(1, "Joining date is required."),
    employmentStatus: z.string().trim().min(1, "Employment status is required."),
  })
  .superRefine((value, ctx) => {
    if (value.loginEmail && value.loginEmail.toLowerCase() !== value.email) {
      ctx.addIssue({
        code: "custom",
        path: ["loginEmail"],
        message: "Login email must match the email address.",
      });
    }
  });

const updateEmploymentSchema = z.object({
  employeeId: z.string().min(1),
  phone: optionalText,
  departmentId: z.string().trim().min(1, "Department is required."),
  designationId: z.string().trim().min(1, "Designation is required."),
  joinDate: z.string().trim().min(1, "Joining date is required."),
  employmentStatus: z.string().trim().min(1, "Employment status is required."),
});

const setActiveSchema = z
  .object({
    employeeId: z.string().min(1),
    active: z.boolean(),
    confirm: z.boolean().optional(),
  })
  .superRefine((value, ctx) => {
    if (!value.active && !value.confirm) {
      ctx.addIssue({
        code: "custom",
        path: ["confirm"],
        message: "Confirm deactivation to continue.",
      });
    }
  });

const permissionGroupsSchema = z.object({
  employeeId: z.string().min(1),
  groups: z.object({
    "manage-employees": z.boolean(),
    "manage-salary-structures": z.boolean(),
    "manage-attendance": z.boolean(),
    "generate-payroll": z.boolean(),
    "approve-leave": z.boolean(),
    "edit-attendance": z.boolean(),
    "view-payroll-reports": z.boolean(),
    "manage-employee-documents": z.boolean(),
  }),
});

const rejectSchema = z.object({
  requestId: z.string().min(1),
  reason: z.string().trim().min(1, "A reason is required to reject."),
});

const idSchema = z.object({
  employeeId: z.string().min(1),
});

const requestIdSchema = z.object({
  requestId: z.string().min(1),
});

type Actor = {
  id: string;
  tenantId: string;
};

type Tx = Prisma.TransactionClient;

type ProvisionInput = {
  tenantId: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string | null;
  departmentId: string;
  designationId: string;
  joinDate: Date;
  employmentStatus: string;
  passwordHash: string;
};

const hrInclude = {
  user: {
    include: {
      userRoles: { include: { role: true } },
    },
  },
  department: true,
  designation: true,
} satisfies Prisma.EmployeeInclude;

function parseInput<T>(schema: z.ZodType<T>, value: unknown): T {
  const parsed = schema.safeParse(value);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path[0];
      if (typeof key === "string" && !fieldErrors[key]) {
        fieldErrors[key] = issue.message;
      }
    }
    throw new HrError(
      Object.values(fieldErrors)[0] ?? "Check the highlighted fields.",
      "VALIDATION",
      fieldErrors,
    );
  }
  return parsed.data;
}

function parseJoinDate(value: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    throw new HrError("Enter a valid joining date.", "VALIDATION", {
      joinDate: "Enter a valid joining date.",
    });
  }
  const date = new Date(`${value}T00:00:00.000Z`);
  if (Number.isNaN(date.getTime())) {
    throw new HrError("Enter a valid joining date.", "VALIDATION", {
      joinDate: "Enter a valid joining date.",
    });
  }
  return date;
}

async function authorize(): Promise<Actor> {
  const user = await requireUser();
  await requirePermission(user.id, HR_ADMIN);
  return { id: user.id, tenantId: user.tenantId };
}

async function unusablePasswordHash() {
  return bcrypt.hash(randomBytes(32).toString("base64url"), 12);
}

function logInviteInDevelopment(inviteUrl: string) {
  if (process.env.NODE_ENV === "development") {
    console.log(inviteUrl);
  }
}

async function audit(
  actor: Actor,
  input: {
    action: string;
    recordId?: string | null;
    before?: unknown;
    after?: unknown;
    reason?: string | null;
  },
) {
  const { ip } = await getRequestMeta();
  await writeAudit({
    tenantId: actor.tenantId,
    userId: actor.id,
    role: "Super Admin",
    action: input.action,
    module: "hr",
    recordId: input.recordId,
    before: input.before,
    after: input.after,
    reason: input.reason,
    result: "SUCCESS",
    ip,
  });
}

async function assertOrg(
  client: Tx | typeof prisma,
  tenantId: string,
  departmentId: string,
  designationId: string,
) {
  const department = await client.department.findFirst({
    where: { id: departmentId, tenantId, status: "ACTIVE" },
    select: { id: true },
  });
  if (!department) {
    throw new HrError("Choose a department.", "DESIGNATION_MISMATCH", {
      departmentId: "Choose a department.",
    });
  }

  const designation = await client.designation.findFirst({
    where: { id: designationId, tenantId, status: "ACTIVE" },
    select: { departmentId: true },
  });
  if (!designation || designation.departmentId !== departmentId) {
    throw new HrError(
      "Designation does not belong to the selected department.",
      "DESIGNATION_MISMATCH",
      {
        designationId: "Designation does not belong to the selected department.",
      },
    );
  }
}

async function provisionHrAccount(tx: Tx, input: ProvisionInput) {
  await assertOrg(tx, input.tenantId, input.departmentId, input.designationId);

  const existing = await tx.user.findUnique({
    where: {
      tenantId_email: { tenantId: input.tenantId, email: input.email },
    },
    select: { id: true },
  });
  if (existing) {
    throw new HrError("An account with this email already exists.", "DUPLICATE_EMAIL", {
      email: "An account with this email already exists.",
    });
  }

  const hrRole = await tx.role.findUnique({
    where: { tenantId_name: { tenantId: input.tenantId, name: "HR" } },
    select: { id: true },
  });
  if (!hrRole) {
    throw new HrError("HR role is not configured.", "NOT_FOUND");
  }

  let user;
  try {
    user = await tx.user.create({
      data: {
        tenantId: input.tenantId,
        email: input.email,
        name: `${input.firstName} ${input.lastName}`,
        passwordHash: input.passwordHash,
        status: "ACTIVE",
      },
    });
  } catch (error) {
    if (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === "P2002"
    ) {
      throw new HrError("An account with this email already exists.", "DUPLICATE_EMAIL", {
        email: "An account with this email already exists.",
      });
    }
    throw error;
  }

  await tx.userRole.create({
    data: {
      tenantId: input.tenantId,
      userId: user.id,
      roleId: hrRole.id,
    },
  });

  const counter = await tx.counter.upsert({
    where: { tenantId_key: { tenantId: input.tenantId, key: "HR" } },
    create: { tenantId: input.tenantId, key: "HR", value: 1 },
    update: { value: { increment: 1 } },
  });
  const employeeNo = `HR-${String(counter.value).padStart(3, "0")}`;

  if (process.env.NODE_ENV === "test" && hrTesting.failBeforeEmployeeCreate) {
    throw new Error("Employee failed");
  }

  const employee = await tx.employee.create({
    data: {
      tenantId: input.tenantId,
      userId: user.id,
      employeeNo,
      kind: "HR",
      firstName: input.firstName,
      lastName: input.lastName,
      phone: input.phone,
      departmentId: input.departmentId,
      designationId: input.designationId,
      joinDate: input.joinDate,
      employmentStatus: input.employmentStatus,
    },
  });

  const issued = await createAuthTokenRecord(tx, {
    tenantId: input.tenantId,
    userId: user.id,
    purpose: "INVITE",
  });

  return {
    userId: user.id,
    employeeId: employee.id,
    employeeNo,
    token: issued.token,
  };
}

function statusLabel(status: "ACTIVE" | "INACTIVE"): HrStatus {
  return status === "ACTIVE" ? "Active" : "Inactive";
}

async function requestNow() {
  await io();
  return new Date();
}

function monthRange(now: Date) {
  const start = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), 1));
  const end = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() + 1, 1));
  return { start, end };
}

type EmployeeRow = Prisma.EmployeeGetPayload<{ include: typeof hrInclude }>;

function toListItem(employee: EmployeeRow, now: Date) {
  return {
    id: employee.id,
    employeeNo: employee.employeeNo,
    firstName: employee.firstName,
    lastName: employee.lastName,
    email: employee.user.email,
    phone: employee.phone ?? "",
    department: employee.department?.name ?? "—",
    departmentId: employee.departmentId,
    designation: employee.designation?.name ?? "—",
    joinedLabel: formatJoinedLabel(employee.joinDate),
    status: statusLabel(employee.user.status),
    lastLogin: formatLastLogin(employee.user.lastLoginAt, now),
    employmentStatus: employee.employmentStatus,
  };
}

function listWhere(
  tenantId: string,
  query: { q?: string; departmentId?: string; status?: string },
): Prisma.EmployeeWhereInput {
  const q = query.q?.trim();
  const status =
    query.status === "Active" ? "ACTIVE" : query.status === "Inactive" ? "INACTIVE" : null;
  return {
    tenantId,
    kind: "HR",
    ...(query.departmentId ? { departmentId: query.departmentId } : {}),
    ...(status ? { user: { status } } : {}),
    ...(q
      ? {
          OR: [
            { employeeNo: { contains: q, mode: "insensitive" } },
            { firstName: { contains: q, mode: "insensitive" } },
            { lastName: { contains: q, mode: "insensitive" } },
            { user: { email: { contains: q, mode: "insensitive" } } },
            { phone: { contains: q, mode: "insensitive" } },
          ],
        }
      : {}),
  };
}

async function findHr(tenantId: string, employeeId: string, client: Tx | typeof prisma = prisma) {
  return client.employee.findFirst({
    where: { id: employeeId, tenantId, kind: "HR" },
    include: hrInclude,
  });
}

async function loadHrRoleKeys(tenantId: string) {
  const rows = await prisma.rolePermission.findMany({
    where: { role: { tenantId, name: "HR" } },
    select: { permission: { select: { key: true } } },
  });
  return new Set(rows.map((row) => row.permission.key));
}

function permissionToggles(effective: Set<string>): HrPermissionToggle[] {
  return HR_PERMISSION_GROUPS.map((group) => ({
    id: group.id,
    label: group.label,
    enabled: groupIsEnabled(group.keys, effective),
  }));
}

export async function listHr(query: {
  q?: string;
  departmentId?: string;
  status?: string;
  page?: number;
}): Promise<HrListResult> {
  const actor = await authorize();
  const page = Math.max(1, query.page ?? 1);
  const where = listWhere(actor.tenantId, query);
  const base = { tenantId: actor.tenantId, kind: "HR" as const };

  const [total, active, inactive, filtered, rows] = await Promise.all([
    prisma.employee.count({ where: base }),
    prisma.employee.count({ where: { ...base, user: { status: "ACTIVE" } } }),
    prisma.employee.count({ where: { ...base, user: { status: "INACTIVE" } } }),
    prisma.employee.count({ where }),
    prisma.employee.findMany({
      where,
      include: hrInclude,
      orderBy: { createdAt: "desc" },
      skip: (page - 1) * PAGE_SIZE,
      take: PAGE_SIZE,
    }),
  ]);

  const now = await requestNow();
  return {
    items: rows.map((row) => toListItem(row, now)),
    total,
    active,
    inactive,
    page,
    pageSize: PAGE_SIZE,
    pageCount: filtered === 0 ? 0 : Math.ceil(filtered / PAGE_SIZE),
  };
}

export async function exportHrCsv(query: {
  q?: string;
  departmentId?: string;
  status?: string;
}) {
  const actor = await authorize();
  const rows = await prisma.employee.findMany({
    where: listWhere(actor.tenantId, query),
    include: hrInclude,
    orderBy: { employeeNo: "asc" },
    take: 5000,
  });
  const header = [
    "HR ID",
    "First Name",
    "Last Name",
    "Email",
    "Phone",
    "Department",
    "Designation",
    "Joined",
    "Status",
    "Last Login",
    "Employment Status",
  ];
  const now = await requestNow();
  const lines = rows.map((row) => {
    const item = toListItem(row, now);
    return [
      item.employeeNo,
      item.firstName,
      item.lastName,
      item.email,
      item.phone,
      item.department,
      item.designation,
      item.joinedLabel,
      item.status,
      item.lastLogin,
      item.employmentStatus,
    ]
      .map(csvCell)
      .join(",");
  });
  return [header.join(","), ...lines].join("\r\n");
}

function csvCell(value: string) {
  let safe = value ?? "";
  if (/^[=+\-@]/.test(safe)) safe = `'${safe}`;
  if (/[",\r\n]/.test(safe)) return `"${safe.replace(/"/g, '""')}"`;
  return safe;
}

export async function createHr(input: unknown) {
  const actor = await authorize();
  const parsed = parseInput(createHrSchema, input);
  const joinDate = parseJoinDate(parsed.joinDate);
  await assertOrg(prisma, actor.tenantId, parsed.departmentId, parsed.designationId);
  const passwordHash = await unusablePasswordHash();
  const origin = await getRequestOrigin();

  const created = await transaction((tx) =>
    provisionHrAccount(tx, {
      tenantId: actor.tenantId,
      firstName: parsed.firstName,
      lastName: parsed.lastName,
      email: parsed.email,
      phone: parsed.phone,
      departmentId: parsed.departmentId,
      designationId: parsed.designationId,
      joinDate,
      employmentStatus: parsed.employmentStatus,
      passwordHash,
    }),
  );

  const inviteUrl = inviteUrlFor(origin, created.token);
  logInviteInDevelopment(inviteUrl);
  await audit(actor, {
    action: "HR_CREATED",
    recordId: created.employeeId,
    after: {
      employeeId: created.employeeId,
      employeeNo: created.employeeNo,
      email: parsed.email,
      firstName: parsed.firstName,
      lastName: parsed.lastName,
    },
  });

  return {
    employeeId: created.employeeId,
    employeeNo: created.employeeNo,
    userId: created.userId,
    inviteUrl,
  };
}

export async function getHr(employeeId: string): Promise<HrProfile | null> {
  const actor = await authorize();
  const employee = await findHr(actor.tenantId, employeeId);
  if (!employee) return null;
  const effective = new Set(await getPermissions(employee.userId));
  const now = await requestNow();
  const locked =
    employee.user.lockedUntil != null && employee.user.lockedUntil.getTime() > now.getTime();
  return {
    id: employee.id,
    userId: employee.userId,
    employeeNo: employee.employeeNo,
    firstName: employee.firstName,
    lastName: employee.lastName,
    email: employee.user.email,
    phone: employee.phone ?? "",
    departmentId: employee.departmentId,
    department: employee.department?.name ?? "—",
    designationId: employee.designationId,
    designation: employee.designation?.name ?? "—",
    joined: formatJoinedInput(employee.joinDate),
    joinedLabel: formatJoinedLabel(employee.joinDate),
    status: statusLabel(employee.user.status),
    lastLogin: formatLastLogin(employee.user.lastLoginAt, now),
    employmentStatus: employee.employmentStatus,
    failedLogins: employee.user.failedLogins,
    locked,
    permissions: permissionToggles(effective),
  };
}

export async function updateHrEmployment(input: unknown) {
  const actor = await authorize();
  const parsed = parseInput(updateEmploymentSchema, input);
  const joinDate = parseJoinDate(parsed.joinDate);
  await assertOrg(prisma, actor.tenantId, parsed.departmentId, parsed.designationId);

  const updated = await transaction(async (tx) => {
    const employee = await findHr(actor.tenantId, parsed.employeeId, tx);
    if (!employee) throw new HrError("HR account not found.", "NOT_FOUND");
    await assertOrg(tx, actor.tenantId, parsed.departmentId, parsed.designationId);
    const before = {
      phone: employee.phone,
      departmentId: employee.departmentId,
      designationId: employee.designationId,
      joinDate: employee.joinDate?.toISOString() ?? null,
      employmentStatus: employee.employmentStatus,
    };
    const next = await tx.employee.update({
      where: { id: employee.id },
      data: {
        phone: parsed.phone,
        departmentId: parsed.departmentId,
        designationId: parsed.designationId,
        joinDate,
        employmentStatus: parsed.employmentStatus,
      },
    });
    return { before, employeeId: next.id };
  });

  await audit(actor, {
    action: "HR_UPDATED",
    recordId: updated.employeeId,
    before: updated.before,
    after: {
      phone: parsed.phone,
      departmentId: parsed.departmentId,
      designationId: parsed.designationId,
      joinDate: joinDate.toISOString(),
      employmentStatus: parsed.employmentStatus,
    },
  });
}

export async function saveHrPermissionOverrides(input: unknown) {
  const actor = await authorize();
  const parsed = parseInput(permissionGroupsSchema, input);
  const employee = await findHr(actor.tenantId, parsed.employeeId);
  if (!employee) throw new HrError("HR account not found.", "NOT_FOUND");

  const [roleDefaults, effectiveKeys] = await Promise.all([
    loadHrRoleKeys(actor.tenantId),
    getPermissions(employee.userId),
  ]);
  const effective = new Set(effectiveKeys);
  const plan = planPermissionOverrides({
    roleDefaults,
    effective,
    groups: HR_PERMISSION_GROUPS,
    nextChecked: parsed.groups,
  });

  const keys = Array.from(new Set([...plan.upserts.map((row) => row.key), ...plan.deletes]));
  await transaction(async (tx) => {
    if (keys.length === 0) return;
    const permissions = await tx.permission.findMany({
      where: { key: { in: keys } },
      select: { id: true, key: true },
    });
    const byKey = new Map(permissions.map((row) => [row.key, row.id]));

    for (const key of plan.deletes) {
      const permissionId = byKey.get(key);
      if (!permissionId) continue;
      await tx.userPermissionOverride.deleteMany({
        where: { userId: employee.userId, permissionId },
      });
    }

    for (const change of plan.upserts) {
      const permissionId = byKey.get(change.key);
      if (!permissionId) continue;
      await tx.userPermissionOverride.upsert({
        where: {
          userId_permissionId: { userId: employee.userId, permissionId },
        },
        create: {
          tenantId: actor.tenantId,
          userId: employee.userId,
          permissionId,
          granted: change.granted,
        },
        update: { granted: change.granted },
      });
    }
  });

  await audit(actor, {
    action: "HR_PERMISSIONS_UPDATED",
    recordId: employee.id,
    before: { enabled: permissionToggles(effective).filter((row) => row.enabled).map((row) => row.id) },
    after: {
      upserts: plan.upserts,
      deletes: plan.deletes,
    },
  });
}

export async function listHrActivity(employeeId: string): Promise<HrActivityRow[]> {
  const actor = await authorize();
  const employee = await findHr(actor.tenantId, employeeId);
  if (!employee) return [];
  const logs = await prisma.auditLog.findMany({
    where: { tenantId: actor.tenantId, userId: employee.userId },
    orderBy: { createdAt: "desc" },
    take: 50,
  });
  return logs.map((log) => ({
    id: log.id,
    date: formatActivityDate(log.createdAt),
    action: log.action,
    module: log.module,
    record: log.recordId ?? "—",
  }));
}

export async function unlockHr(input: unknown) {
  const actor = await authorize();
  const parsed = parseInput(idSchema, input);
  const employee = await transaction(async (tx) => {
    const row = await findHr(actor.tenantId, parsed.employeeId, tx);
    if (!row) throw new HrError("HR account not found.", "NOT_FOUND");
    await tx.user.update({
      where: { id: row.userId },
      data: { failedLogins: 0, lockedUntil: null },
    });
    return row;
  });
  await audit(actor, {
    action: "HR_UNLOCKED",
    recordId: employee.id,
    before: {
      failedLogins: employee.user.failedLogins,
      lockedUntil: employee.user.lockedUntil?.toISOString() ?? null,
    },
    after: { failedLogins: 0, lockedUntil: null },
  });
}

export async function sendHrPasswordReset(input: unknown) {
  const actor = await authorize();
  const parsed = parseInput(idSchema, input);
  const origin = await getRequestOrigin();
  const issued = await transaction(async (tx) => {
    const employee = await findHr(actor.tenantId, parsed.employeeId, tx);
    if (!employee) throw new HrError("HR account not found.", "NOT_FOUND");
    await tx.authToken.updateMany({
      where: { userId: employee.userId, purpose: "RESET", usedAt: null },
      data: { usedAt: new Date() },
    });
    const token = await createAuthTokenRecord(tx, {
      tenantId: actor.tenantId,
      userId: employee.userId,
      purpose: "RESET",
    });
    return { employeeId: employee.id, token: token.token };
  });
  const inviteUrl = inviteUrlFor(origin, issued.token);
  logInviteInDevelopment(inviteUrl);
  await audit(actor, {
    action: "HR_PASSWORD_RESET",
    recordId: issued.employeeId,
    after: { purpose: "RESET" },
  });
  return { inviteUrl };
}

export async function revokeHrSessions(input: unknown) {
  const actor = await authorize();
  const parsed = parseInput(idSchema, input);
  const employee = await findHr(actor.tenantId, parsed.employeeId);
  if (!employee) throw new HrError("HR account not found.", "NOT_FOUND");
  const isSuperAdmin = employee.user.userRoles.some(
    (membership) => membership.role.name === "Super Admin",
  );
  if (isSuperAdmin) {
    throw new HrError(
      "Super Admin accounts cannot be changed from this screen.",
      "SUPER_ADMIN",
    );
  }
  await revokeAllSessions(employee.userId);
  await audit(actor, {
    action: "HR_SESSIONS_REVOKED",
    recordId: employee.id,
  });
}

export async function setHrActive(input: unknown) {
  const actor = await authorize();
  const parsed = parseInput(setActiveSchema, input);

  const updated = await transaction(async (tx) => {
    const employee = await findHr(actor.tenantId, parsed.employeeId, tx);
    if (!employee) throw new HrError("HR account not found.", "NOT_FOUND");
    const isSuperAdmin = employee.user.userRoles.some(
      (membership) => membership.role.name === "Super Admin",
    );

    if (!parsed.active) {
      await assertNotLastSuperAdmin(employee.userId, tx);
      if (isSuperAdmin) {
        throw new HrError(
          "Super Admin accounts cannot be deactivated.",
          "SUPER_ADMIN",
        );
      }
    }

    await tx.user.update({
      where: { id: employee.userId },
      data: { status: parsed.active ? "ACTIVE" : "INACTIVE" },
    });

    if (!parsed.active) {
      await tx.session.updateMany({
        where: { userId: employee.userId, revokedAt: null },
        data: { revokedAt: new Date() },
      });
    }

    return {
      employeeId: employee.id,
      userId: employee.userId,
      before: employee.user.status,
    };
  });

  if (!parsed.active) {
    await revokeAllSessions(updated.userId);
  }

  await audit(actor, {
    action: "HR_STATUS_CHANGED",
    recordId: updated.employeeId,
    before: { status: updated.before },
    after: { status: parsed.active ? "ACTIVE" : "INACTIVE" },
  });
}

export async function listDepartments(): Promise<OrgDepartment[]> {
  const actor = await authorize();
  return prisma.department.findMany({
    where: { tenantId: actor.tenantId, status: "ACTIVE" },
    orderBy: { name: "asc" },
    select: { id: true, name: true },
  });
}

export async function listDesignations(departmentId?: string): Promise<OrgDesignation[]> {
  const actor = await authorize();
  return prisma.designation.findMany({
    where: {
      tenantId: actor.tenantId,
      status: "ACTIVE",
      ...(departmentId ? { departmentId } : {}),
    },
    orderBy: { name: "asc" },
    select: { id: true, name: true, departmentId: true },
  });
}

export async function countPendingHrRequests() {
  const actor = await authorize();
  return prisma.hrAccountRequest.count({
    where: { tenantId: actor.tenantId, status: "PENDING" },
  });
}

export async function listHrAccountRequests(): Promise<HrRequestListResult> {
  const actor = await authorize();
  const { start, end } = monthRange(await requestNow());
  const [items, pending, approvedThisMonth, rejectedThisMonth] = await Promise.all([
    prisma.hrAccountRequest.findMany({
      where: { tenantId: actor.tenantId },
      include: {
        requestedBy: { select: { name: true, email: true } },
        department: { select: { name: true } },
        designation: { select: { name: true } },
      },
      orderBy: { createdAt: "desc" },
      take: 100,
    }),
    prisma.hrAccountRequest.count({
      where: { tenantId: actor.tenantId, status: "PENDING" },
    }),
    prisma.hrAccountRequest.count({
      where: {
        tenantId: actor.tenantId,
        status: "APPROVED",
        decidedAt: { gte: start, lt: end },
      },
    }),
    prisma.hrAccountRequest.count({
      where: {
        tenantId: actor.tenantId,
        status: "REJECTED",
        decidedAt: { gte: start, lt: end },
      },
    }),
  ]);

  return {
    pending,
    approvedThisMonth,
    rejectedThisMonth,
    items: items.map((row) => ({
      id: row.id,
      name: `${row.firstName} ${row.lastName}`,
      email: row.email,
      phone: row.phone ?? "",
      requestedBy: row.requestedBy.name?.trim() || row.requestedBy.email,
      department: row.department?.name ?? "—",
      designation: row.designation?.name ?? "—",
      role: "HR",
      requestedOn: formatRequestedOn(row.createdAt),
      status:
        row.status === "PENDING"
          ? "Pending"
          : row.status === "APPROVED"
            ? "Approved"
            : "Rejected",
    })),
  };
}

export async function approveRequest(input: unknown) {
  const actor = await authorize();
  const parsed = parseInput(requestIdSchema, input);
  const passwordHash = await unusablePasswordHash();
  const origin = await getRequestOrigin();

  const created = await transaction(async (tx) => {
    const request = await tx.hrAccountRequest.findFirst({
      where: { id: parsed.requestId, tenantId: actor.tenantId },
    });
    if (!request) throw new HrError("Request not found.", "NOT_FOUND");
    if (request.status !== "PENDING") {
      throw new HrError("This request has already been decided.", "INVALID_STATUS");
    }
    if (!request.departmentId || !request.designationId) {
      throw new HrError(
        "Designation does not belong to the selected department.",
        "DESIGNATION_MISMATCH",
      );
    }

    const provisioned = await provisionHrAccount(tx, {
      tenantId: actor.tenantId,
      firstName: request.firstName,
      lastName: request.lastName,
      email: request.email.trim().toLowerCase(),
      phone: request.phone,
      departmentId: request.departmentId,
      designationId: request.designationId,
      joinDate: new Date(),
      employmentStatus: "Full-time",
      passwordHash,
    });

    await tx.hrAccountRequest.update({
      where: { id: request.id },
      data: {
        status: "APPROVED",
        decidedById: actor.id,
        decidedAt: new Date(),
      },
    });

    return { ...provisioned, requestId: request.id };
  });

  const inviteUrl = inviteUrlFor(origin, created.token);
  logInviteInDevelopment(inviteUrl);
  await audit(actor, {
    action: "HR_REQUEST_APPROVED",
    recordId: created.requestId,
    after: {
      requestId: created.requestId,
      employeeId: created.employeeId,
      employeeNo: created.employeeNo,
    },
  });

  return {
    employeeId: created.employeeId,
    employeeNo: created.employeeNo,
    userId: created.userId,
    inviteUrl,
  };
}

export async function rejectRequest(input: unknown) {
  const actor = await authorize();
  const parsed = parseInput(rejectSchema, input);

  const updated = await transaction(async (tx) => {
    const request = await tx.hrAccountRequest.findFirst({
      where: { id: parsed.requestId, tenantId: actor.tenantId },
    });
    if (!request) throw new HrError("Request not found.", "NOT_FOUND");
    if (request.status !== "PENDING") {
      throw new HrError("This request has already been decided.", "INVALID_STATUS");
    }
    return tx.hrAccountRequest.update({
      where: { id: request.id },
      data: {
        status: "REJECTED",
        decidedById: actor.id,
        decisionReason: parsed.reason,
        decidedAt: new Date(),
      },
    });
  });

  await audit(actor, {
    action: "HR_REQUEST_REJECTED",
    recordId: updated.id,
    reason: parsed.reason,
    before: { status: "PENDING" },
    after: { status: "REJECTED" },
  });
}
