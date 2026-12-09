"use client";

import { useState } from "react";
import { PageHeader } from "@/components/super-admin/PageHeader";
import {
  permissionKeys,
  permissionList,
  permissionMatrixDefaults,
  roles,
  rolesProtectionNote,
  type PermissionKey,
} from "@/data/roles";

const tabs = ["Permission List", "Matrix"] as const;
type Tab = (typeof tabs)[number];

type MatrixState = Record<
  PermissionKey,
  { superAdmin: boolean; hr: boolean; employee: boolean }
>;

function MatrixCheckbox({
  checked,
  disabled = false,
  onChange,
}: {
  checked: boolean;
  disabled?: boolean;
  onChange?: (checked: boolean) => void;
}) {
  return (
    <input
      type="checkbox"
      checked={checked}
      disabled={disabled}
      onChange={(e) => onChange?.(e.target.checked)}
      className={`h-4 w-4 rounded-[3px] border border-card-border ${
        disabled
          ? "accent-[#9a9a9a] opacity-70"
          : "accent-[var(--accent)]"
      }`}
    />
  );
}

function PermissionListPanel() {
  return (
    <section className="rounded-[4px] border border-card-border bg-card px-5 py-4">
      <h2 className="text-[12px] font-bold uppercase tracking-[0.06em] text-[#1a1a1a]">
        Permission List
      </h2>
      <div className="mt-3 overflow-x-auto">
        <table className="w-full table-fixed border-collapse text-left">
          <thead>
            <tr className="border-b border-card-border">
              {[
                ["Permission", "w-[22%]"],
                ["Module", "w-[13%]"],
                ["Action", "w-[11%]"],
                ["Description", "w-[22%]"],
                ["Allowed role", "w-[18%]"],
                ["Data scope", "w-[14%]"],
              ].map(([col, width]) => (
                <th
                  key={col}
                  className={`${width} py-2.5 pr-3 text-[10.5px] font-semibold uppercase tracking-[0.06em] text-muted last:pr-0`}
                >
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {permissionList.map((row) => (
              <tr
                key={row.key}
                className="border-b border-card-border/80 last:border-b-0"
              >
                <td className="py-3.5 pr-3 font-mono text-[12px] text-[#1a1a1a]">
                  {row.key}
                </td>
                <td className="py-3.5 pr-3 text-[13px] text-[#1a1a1a]">
                  {row.module}
                </td>
                <td className="py-3.5 pr-3 text-[13px] text-[#1a1a1a]">
                  {row.action}
                </td>
                <td className="py-3.5 pr-3 text-[13px] text-[#1a1a1a]">
                  {row.description}
                </td>
                <td className="py-3.5 pr-3 text-[13px] text-[#1a1a1a]">
                  {row.allowedRole}
                </td>
                <td className="py-3.5 text-[13px] text-[#1a1a1a]">
                  {row.dataScope}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-3 text-[12px] text-muted-light">{rolesProtectionNote}</p>
    </section>
  );
}

function MatrixPanel({
  matrix,
  onChange,
}: {
  matrix: MatrixState;
  onChange: (
    key: PermissionKey,
    role: "hr" | "employee",
    checked: boolean,
  ) => void;
}) {
  return (
    <div className="grid grid-cols-1 gap-3 lg:grid-cols-[minmax(240px,0.85fr)_minmax(0,1.6fr)]">
      <section className="rounded-[4px] border border-card-border bg-card px-5 py-4">
        <h2 className="text-[12px] font-bold uppercase tracking-[0.06em] text-[#1a1a1a]">
          Roles
        </h2>
        <ul className="mt-1">
          {roles.map((role, index) => {
            const last = index === roles.length - 1;
            return (
              <li
                key={role.name}
                className={`flex items-center justify-between gap-3 py-3 ${
                  last ? "" : "border-b border-card-border"
                }`}
              >
                <span className="text-[13px] font-medium text-[#1a1a1a]">
                  {role.name}
                </span>
                <span className="text-[13px] font-bold text-[#1a1a1a]">
                  {role.scope}
                </span>
              </li>
            );
          })}
        </ul>
        <p className="mt-3 text-[12px] text-muted-light">{rolesProtectionNote}</p>
      </section>

      <section className="rounded-[4px] border border-card-border bg-card px-5 py-4">
        <h2 className="text-[12px] font-bold uppercase tracking-[0.06em] text-[#1a1a1a]">
          Permission Matrix
        </h2>
        <div className="mt-3 overflow-x-auto">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="border-b border-card-border">
                <th className="py-2.5 pr-3 text-left text-[10.5px] font-semibold uppercase tracking-[0.08em] text-muted">
                  Permission
                </th>
                <th className="w-[88px] py-2.5 text-center text-[10.5px] font-semibold uppercase tracking-[0.06em] text-muted">
                  Super Admin
                </th>
                <th className="w-[56px] py-2.5 text-center text-[10.5px] font-semibold uppercase tracking-[0.08em] text-muted">
                  HR
                </th>
                <th className="w-[72px] py-2.5 text-center text-[10.5px] font-semibold uppercase tracking-[0.08em] text-muted">
                  Employee
                </th>
              </tr>
            </thead>
            <tbody>
              {permissionKeys.map((key) => (
                <tr
                  key={key}
                  className="border-b border-card-border/80 last:border-b-0"
                >
                  <td className="py-3 pr-3 font-mono text-[12.5px] text-[#1a1a1a]">
                    {key}
                  </td>
                  <td className="py-3 text-center">
                    <MatrixCheckbox checked={matrix[key].superAdmin} disabled />
                  </td>
                  <td className="py-3 text-center">
                    <MatrixCheckbox
                      checked={matrix[key].hr}
                      onChange={(checked) => onChange(key, "hr", checked)}
                    />
                  </td>
                  <td className="py-3 text-center">
                    <MatrixCheckbox
                      checked={matrix[key].employee}
                      onChange={(checked) => onChange(key, "employee", checked)}
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-[12px] text-muted-light">
          Sample selection for layout.
        </p>
      </section>
    </div>
  );
}

export function RolesPermissionsView() {
  const [activeTab, setActiveTab] = useState<Tab>("Permission List");
  const [matrix, setMatrix] = useState<MatrixState>(permissionMatrixDefaults);

  return (
    <>
      <PageHeader
        title="Permissions"
        subtitle="Each permission: name, module, action, description, allowed role, optional data scope"
        actions={
          <button
            type="button"
            className="inline-flex h-9 items-center rounded-[4px] border border-card-border bg-card px-3.5 text-[12.5px] font-semibold text-[#1a1a1a] transition-colors hover:bg-white"
          >
            + Add role
          </button>
        }
      />

      <div className="border-b border-card-border">
        <nav className="flex flex-wrap gap-x-5 gap-y-0">
          {tabs.map((tab) => {
            const active = tab === activeTab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={`relative pb-2.5 pt-0.5 text-[13px] transition-colors ${
                  active
                    ? "font-semibold text-[#1a1a1a]"
                    : "font-medium text-muted hover:text-[#1a1a1a]"
                }`}
              >
                {tab}
                {active ? (
                  <span className="absolute inset-x-0 -bottom-px h-[2px] bg-accent" />
                ) : null}
              </button>
            );
          })}
        </nav>
      </div>

      <div className="mt-3 pb-2">
        {activeTab === "Permission List" ? <PermissionListPanel /> : null}
        {activeTab === "Matrix" ? (
          <MatrixPanel
            matrix={matrix}
            onChange={(key, role, checked) =>
              setMatrix((prev) => ({
                ...prev,
                [key]: { ...prev[key], [role]: checked },
              }))
            }
          />
        ) : null}
      </div>
    </>
  );
}
