export const roles = [
  { name: "Super Admin", scope: "Full control" },
  { name: "HR", scope: "HR operations" },
  { name: "Employee", scope: "Own records" },
] as const;

export const rolesProtectionNote =
  "Super Admin is protected. HR cannot grant itself Super Admin permissions.";

export const permissionList = [
  {
    key: "attendance.view.all",
    module: "Attendance",
    action: "View",
    description: "View all attendance",
    allowedRole: "Super Admin, HR",
    dataScope: "All",
  },
  {
    key: "attendance.correct",
    module: "Attendance",
    action: "Correct",
    description: "Correct attendance",
    allowedRole: "Super Admin, HR",
    dataScope: "[scope]",
  },
  {
    key: "payroll.view",
    module: "Payroll",
    action: "View",
    description: "View salary and payroll",
    allowedRole: "Super Admin",
    dataScope: "All",
  },
  {
    key: "payroll.approve",
    module: "Payroll",
    action: "Approve",
    description: "Approve payroll runs",
    allowedRole: "Super Admin",
    dataScope: "All",
  },
  {
    key: "employee.create",
    module: "Employees",
    action: "Create",
    description: "Create employee records",
    allowedRole: "Super Admin, HR",
    dataScope: "All",
  },
] as const;

export const permissionKeys = [
  "employee.view",
  "employee.create",
  "attendance.view.all",
  "attendance.correct",
  "leave.approve",
  "payroll.view",
  "payroll.approve",
  "settings.manage",
  "audit.view",
] as const;

export type PermissionKey = (typeof permissionKeys)[number];

/** Sample matrix from the mockup: Super Admin all on (locked), HR first five, Employee none. */
export const permissionMatrixDefaults: Record<
  PermissionKey,
  { superAdmin: boolean; hr: boolean; employee: boolean }
> = {
  "employee.view": { superAdmin: true, hr: true, employee: false },
  "employee.create": { superAdmin: true, hr: true, employee: false },
  "attendance.view.all": { superAdmin: true, hr: true, employee: false },
  "attendance.correct": { superAdmin: true, hr: true, employee: false },
  "leave.approve": { superAdmin: true, hr: true, employee: false },
  "payroll.view": { superAdmin: true, hr: false, employee: false },
  "payroll.approve": { superAdmin: true, hr: false, employee: false },
  "settings.manage": { superAdmin: true, hr: false, employee: false },
  "audit.view": { superAdmin: true, hr: false, employee: false },
};
