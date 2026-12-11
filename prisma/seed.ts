import { config as loadEnv } from "dotenv";
import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

loadEnv();

const prisma = new PrismaClient();

const TENANT_ID = "seed-tenant-crescent-builders";

const PERMISSIONS: Array<{
  key: string;
  module: string;
  action: string;
  description: string;
}> = [
  {
    key: "employee.view",
    module: "employee",
    action: "view",
    description: "View employees",
  },
  {
    key: "employee.create",
    module: "employee",
    action: "create",
    description: "Create employees",
  },
  {
    key: "employee.edit",
    module: "employee",
    action: "edit",
    description: "Edit employees",
  },
  {
    key: "employee.deactivate",
    module: "employee",
    action: "deactivate",
    description: "Deactivate employees",
  },
  {
    key: "employee.documents",
    module: "employee",
    action: "documents",
    description: "Manage employee documents",
  },
  {
    key: "attendance.view.all",
    module: "attendance",
    action: "view.all",
    description: "View all attendance",
  },
  {
    key: "attendance.edit",
    module: "attendance",
    action: "edit",
    description: "Edit attendance",
  },
  {
    key: "attendance.correct",
    module: "attendance",
    action: "correct",
    description: "Correct attendance",
  },
  {
    key: "attendance.approve",
    module: "attendance",
    action: "approve",
    description: "Approve attendance",
  },
  {
    key: "attendance.deduction.waive",
    module: "attendance",
    action: "deduction.waive",
    description: "Waive attendance deductions",
  },
  {
    key: "leave.view",
    module: "leave",
    action: "view",
    description: "View leave",
  },
  {
    key: "leave.approve",
    module: "leave",
    action: "approve",
    description: "Approve leave",
  },
  {
    key: "leave.reject",
    module: "leave",
    action: "reject",
    description: "Reject leave",
  },
  {
    key: "leave.policies",
    module: "leave",
    action: "policies",
    description: "Manage leave policies",
  },
  {
    key: "payroll.view",
    module: "payroll",
    action: "view",
    description: "View payroll",
  },
  {
    key: "payroll.edit",
    module: "payroll",
    action: "edit",
    description: "Edit payroll",
  },
  {
    key: "payroll.generate",
    module: "payroll",
    action: "generate",
    description: "Generate payroll",
  },
  {
    key: "payroll.approve",
    module: "payroll",
    action: "approve",
    description: "Approve payroll",
  },
  {
    key: "payroll.export",
    module: "payroll",
    action: "export",
    description: "Export payroll",
  },
  {
    key: "payroll.reports.view",
    module: "payroll",
    action: "reports.view",
    description: "View payroll reports",
  },
  {
    key: "admin.hr",
    module: "admin",
    action: "hr",
    description: "Manage HR accounts",
  },
  {
    key: "admin.departments",
    module: "admin",
    action: "departments",
    description: "Manage departments",
  },
  {
    key: "admin.designations",
    module: "admin",
    action: "designations",
    description: "Manage designations",
  },
  {
    key: "admin.settings",
    module: "admin",
    action: "settings",
    description: "Manage company settings",
  },
  {
    key: "admin.audit",
    module: "admin",
    action: "audit",
    description: "View audit logs",
  },
];

const SYSTEM_ROLES = ["Super Admin", "HR", "Employee"] as const;

const HR_ROLE_PERMISSIONS = [
  "employee.view",
  "employee.create",
  "employee.edit",
  "employee.documents",
  "attendance.view.all",
  "attendance.approve",
  "leave.view",
  "leave.approve",
  "leave.reject",
] as const;

const DEPARTMENT_NAMES = [
  "Management",
  "Human Resources",
  "Finance & Accounting",
  "Administration",
  "Sales & Marketing",
  "Operations",
  "Construction / Field Operations",
  "Customer Support",
] as const;

const DESIGNATIONS: Array<{ name: string; department: (typeof DEPARTMENT_NAMES)[number] }> = [
  { name: "Director", department: "Management" },
  { name: "HR Manager", department: "Human Resources" },
  { name: "HR Executive", department: "Human Resources" },
  { name: "Accountant", department: "Finance & Accounting" },
  { name: "Operations Manager", department: "Operations" },
  { name: "Project Manager", department: "Operations" },
  { name: "Site Supervisor", department: "Construction / Field Operations" },
  { name: "Technician", department: "Construction / Field Operations" },
];

async function main() {
  const email = process.env.SEED_ADMIN_EMAIL?.trim();
  const password = process.env.SEED_ADMIN_PASSWORD;

  if (!email || !password) {
    throw new Error(
      "Missing SEED_ADMIN_EMAIL or SEED_ADMIN_PASSWORD. Set both in .env before running the seed.",
    );
  }

  if (!process.env.DATABASE_URL || !process.env.DIRECT_URL) {
    throw new Error(
      "Missing DATABASE_URL or DIRECT_URL. Set both in .env before running the seed.",
    );
  }

  const tenant = await prisma.tenant.upsert({
    where: { id: TENANT_ID },
    update: { name: "Crescent Builders" },
    create: {
      id: TENANT_ID,
      name: "Crescent Builders",
    },
  });

  const roles = await Promise.all(
    SYSTEM_ROLES.map((name) =>
      prisma.role.upsert({
        where: {
          tenantId_name: {
            tenantId: tenant.id,
            name,
          },
        },
        update: { isSystem: true },
        create: {
          tenantId: tenant.id,
          name,
          isSystem: true,
        },
      }),
    ),
  );

  const superAdminRole = roles.find((role) => role.name === "Super Admin");
  const hrRole = roles.find((role) => role.name === "HR");
  if (!superAdminRole || !hrRole) {
    throw new Error("Failed to upsert Super Admin or HR role.");
  }

  const permissions = [];
  for (const permission of PERMISSIONS) {
    const row = await prisma.permission.upsert({
      where: { key: permission.key },
      update: {
        tenantId: tenant.id,
        module: permission.module,
        action: permission.action,
        description: permission.description,
      },
      create: {
        tenantId: tenant.id,
        key: permission.key,
        module: permission.module,
        action: permission.action,
        description: permission.description,
      },
    });
    permissions.push(row);
  }

  for (const permission of permissions) {
    await prisma.rolePermission.upsert({
      where: {
        roleId_permissionId: {
          roleId: superAdminRole.id,
          permissionId: permission.id,
        },
      },
      update: {
        tenantId: tenant.id,
        dataScope: null,
      },
      create: {
        tenantId: tenant.id,
        roleId: superAdminRole.id,
        permissionId: permission.id,
        dataScope: null,
      },
    });
  }

  for (const key of HR_ROLE_PERMISSIONS) {
    const permission = permissions.find((row) => row.key === key);
    if (!permission) {
      throw new Error(`Missing permission ${key}`);
    }
    await prisma.rolePermission.upsert({
      where: {
        roleId_permissionId: {
          roleId: hrRole.id,
          permissionId: permission.id,
        },
      },
      update: {
        tenantId: tenant.id,
        dataScope: null,
      },
      create: {
        tenantId: tenant.id,
        roleId: hrRole.id,
        permissionId: permission.id,
        dataScope: null,
      },
    });
  }

  await prisma.rolePermission.deleteMany({
    where: {
      roleId: hrRole.id,
      permission: {
        key: { notIn: [...HR_ROLE_PERMISSIONS] },
      },
    },
  });

  const departmentIds = new Map<string, string>();
  for (const name of DEPARTMENT_NAMES) {
    const department = await prisma.department.upsert({
      where: {
        tenantId_name: {
          tenantId: tenant.id,
          name,
        },
      },
      update: { status: "ACTIVE" },
      create: {
        tenantId: tenant.id,
        name,
        status: "ACTIVE",
      },
    });
    departmentIds.set(name, department.id);
  }

  for (const item of DESIGNATIONS) {
    const departmentId = departmentIds.get(item.department);
    if (!departmentId) {
      throw new Error(`Missing department ${item.department}`);
    }
    await prisma.designation.upsert({
      where: {
        departmentId_name: {
          departmentId,
          name: item.name,
        },
      },
      update: {
        tenantId: tenant.id,
        status: "ACTIVE",
      },
      create: {
        tenantId: tenant.id,
        departmentId,
        name: item.name,
        status: "ACTIVE",
      },
    });
  }

  await prisma.companySetting.upsert({
    where: {
      tenantId_key: {
        tenantId: tenant.id,
        key: "regional",
      },
    },
    update: {
      value: {
        timezone: "America/Chicago",
        currency: "USD",
      },
    },
    create: {
      tenantId: tenant.id,
      key: "regional",
      value: {
        timezone: "America/Chicago",
        currency: "USD",
      },
    },
  });

  const passwordHash = await bcrypt.hash(password, 12);

  const adminUser = await prisma.user.upsert({
    where: {
      tenantId_email: {
        tenantId: tenant.id,
        email,
      },
    },
    update: {
      name: "Super Admin",
      passwordHash,
      status: "ACTIVE",
      failedLogins: 0,
      lockedUntil: null,
    },
    create: {
      tenantId: tenant.id,
      email,
      name: "Super Admin",
      passwordHash,
      status: "ACTIVE",
      failedLogins: 0,
    },
  });

  await prisma.userRole.upsert({
    where: {
      userId_roleId: {
        userId: adminUser.id,
        roleId: superAdminRole.id,
      },
    },
    update: { tenantId: tenant.id },
    create: {
      tenantId: tenant.id,
      userId: adminUser.id,
      roleId: superAdminRole.id,
    },
  });

  console.log(
    `Seed complete: tenant="${tenant.name}", roles=${roles.length}, permissions=${permissions.length}, departments=${DEPARTMENT_NAMES.length}, designations=${DESIGNATIONS.length}`,
  );
}

main()
  .catch((error) => {
    console.error(error instanceof Error ? error.message : error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
