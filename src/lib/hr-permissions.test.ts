import { describe, expect, it } from "vitest";
import { resolvePermissionKeys } from "@/lib/rbac";
import {
  HR_PERMISSION_GROUPS,
  HR_ROLE_DEFAULT_KEYS,
  groupIsEnabled,
  planPermissionOverrides,
} from "@/lib/hr-permissions";

describe("resolvePermissionKeys", () => {
  it("unions role keys with grants and removes denies", () => {
    expect(
      resolvePermissionKeys(
        ["employee.view", "leave.approve", "leave.view"],
        [
          { key: "payroll.reports.view", granted: true },
          { key: "leave.approve", granted: false },
        ],
      ),
    ).toEqual(["employee.view", "leave.view", "payroll.reports.view"]);
  });
});

describe("planPermissionOverrides", () => {
  const roleDefaults = new Set<string>(HR_ROLE_DEFAULT_KEYS);
  const effective = new Set<string>(HR_ROLE_DEFAULT_KEYS);

  function baseline() {
    return Object.fromEntries(
      HR_PERMISSION_GROUPS.map((group) => [
        group.id,
        groupIsEnabled(group.keys, effective),
      ]),
    );
  }

  it("writes nothing when the toggles already match effective access", () => {
    expect(
      planPermissionOverrides({
        roleDefaults,
        effective,
        groups: HR_PERMISSION_GROUPS,
        nextChecked: baseline(),
      }),
    ).toEqual({ upserts: [], deletes: [] });
  });

  it("grants only the payroll report key when that group is turned on", () => {
    const nextChecked = baseline();
    nextChecked["view-payroll-reports"] = true;

    expect(
      planPermissionOverrides({
        roleDefaults,
        effective,
        groups: HR_PERMISSION_GROUPS,
        nextChecked,
      }).upserts,
    ).toEqual([{ key: "payroll.reports.view", granted: true }]);
  });

  it("grants only employee.deactivate when manage employees is turned on", () => {
    const nextChecked = baseline();
    expect(nextChecked["manage-employees"]).toBe(false);
    nextChecked["manage-employees"] = true;

    const plan = planPermissionOverrides({
      roleDefaults,
      effective,
      groups: HR_PERMISSION_GROUPS,
      nextChecked,
    });

    expect(plan.upserts).toEqual([{ key: "employee.deactivate", granted: true }]);
    expect(plan.deletes.sort()).toEqual([
      "employee.create",
      "employee.edit",
      "employee.view",
    ]);
  });
});
