export const HR_PERMISSION_GROUPS = [
  {
    id: "manage-employees",
    label: "Manage employees",
    keys: ["employee.view", "employee.create", "employee.edit", "employee.deactivate"],
  },
  {
    id: "manage-salary-structures",
    label: "Manage salary structures",
    keys: ["payroll.edit"],
  },
  {
    id: "manage-attendance",
    label: "Manage attendance",
    keys: ["attendance.view.all", "attendance.approve"],
  },
  {
    id: "generate-payroll",
    label: "Generate payroll",
    keys: ["payroll.generate"],
  },
  {
    id: "approve-leave",
    label: "Approve leave",
    keys: ["leave.view", "leave.approve", "leave.reject"],
  },
  {
    id: "edit-attendance",
    label: "Edit attendance",
    keys: ["attendance.edit", "attendance.correct"],
  },
  {
    id: "view-payroll-reports",
    label: "View payroll reports",
    keys: ["payroll.reports.view"],
  },
  {
    id: "manage-employee-documents",
    label: "Manage employee documents",
    keys: ["employee.documents"],
  },
] as const;

export type HrPermissionGroupId = (typeof HR_PERMISSION_GROUPS)[number]["id"];

export const HR_ROLE_DEFAULT_KEYS = [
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

export function groupIsEnabled(
  groupKeys: readonly string[],
  effective: ReadonlySet<string>,
): boolean {
  return groupKeys.length > 0 && groupKeys.every((key) => effective.has(key));
}

export type PermissionOverrideChange = {
  key: string;
  granted: boolean;
};

export function planPermissionOverrides(input: {
  roleDefaults: ReadonlySet<string>;
  effective: ReadonlySet<string>;
  groups: readonly { id: string; keys: readonly string[] }[];
  nextChecked: Record<string, boolean>;
}): { upserts: PermissionOverrideChange[]; deletes: string[] } {
  const upserts: PermissionOverrideChange[] = [];
  const deletes: string[] = [];

  for (const group of input.groups) {
    const current = groupIsEnabled(group.keys, input.effective);
    const next = input.nextChecked[group.id];
    if (next === undefined || next === current) continue;

    for (const key of group.keys) {
      const inRole = input.roleDefaults.has(key);
      if (next) {
        if (inRole) deletes.push(key);
        else upserts.push({ key, granted: true });
      } else if (inRole) {
        upserts.push({ key, granted: false });
      } else {
        deletes.push(key);
      }
    }
  }

  return { upserts, deletes };
}
