"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, useTransition, type ReactNode } from "react";
import { ConfirmDialog } from "@/components/hr/ConfirmDialog";
import { HrPermissionsPanel } from "@/components/hr/HrPermissionsPanel";
import { InviteLinkDialog } from "@/components/hr/InviteLinkDialog";
import { StatusBadge } from "@/components/hr/StatusBadge";
import { PageHeader } from "@/components/super-admin/PageHeader";
import type {
  HrActivityRow,
  HrProfile,
  OrgDepartment,
  OrgDesignation,
} from "@/lib/hr-types";
import {
  revokeHrSessionsAction,
  saveHrPermissionsAction,
  sendHrPasswordResetAction,
  setHrActiveAction,
  unlockHrAction,
  updateHrEmploymentAction,
} from "@/server/actions/hr";

const tabs = [
  "Overview",
  "Employment Details",
  "Permissions",
  "Activity History",
  "Account Security",
] as const;

type Tab = (typeof tabs)[number];

const sectionTitleClass =
  "text-[12px] font-bold uppercase tracking-[0.06em] text-[#1a1a1a]";

const thClass =
  "py-2.5 pr-4 text-[10.5px] font-semibold uppercase tracking-[0.08em] text-muted last:pr-0";

const tdClass = "py-3.5 pr-4 text-[13px] text-[#1a1a1a] last:pr-0";

const outlineButtonClass =
  "flex h-9 w-full items-center justify-center rounded-[4px] border border-card-border bg-card text-[12.5px] font-semibold text-[#1a1a1a] transition-colors hover:bg-white disabled:cursor-not-allowed disabled:opacity-60";

const selectClass =
  "h-9 w-full max-w-[240px] rounded-[4px] border border-card-border bg-white px-3 text-right text-[13px] text-[#1a1a1a] outline-none focus:border-accent";

function DetailRow({
  label,
  value,
  last = false,
}: {
  label: string;
  value: ReactNode;
  last?: boolean;
}) {
  return (
    <div
      className={`flex items-start justify-between gap-4 py-[11px] ${
        last ? "" : "border-b border-card-border"
      }`}
    >
      <dt className="shrink-0 text-[12.5px] text-muted">{label}</dt>
      <dd className="min-w-0 text-right text-[13px] font-semibold text-[#1a1a1a]">
        {value}
      </dd>
    </div>
  );
}

function ProfileSummary({ hr }: { hr: HrProfile }) {
  const initials = `${hr.firstName[0] ?? ""}${hr.lastName[0] ?? ""}`.toUpperCase() || "HR";

  return (
    <section className="rounded-[4px] border border-card-border bg-card px-5 py-4">
      <div className="flex items-center gap-4">
        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#1a1a1a] text-[16px] font-bold text-accent">
          {initials}
        </div>
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2.5">
            <h2 className="text-[18px] font-bold text-[#1a1a1a]">
              {hr.firstName} {hr.lastName}
            </h2>
            <StatusBadge status={hr.status} />
          </div>
          <p className="mt-1 text-[12.5px] text-muted">
            {hr.employeeNo} · {hr.department} · Last login {hr.lastLogin.toLowerCase()}
          </p>
        </div>
      </div>
    </section>
  );
}

function OverviewPanel({
  hr,
  activity,
}: {
  hr: HrProfile;
  activity: HrActivityRow[];
}) {
  const recent = activity.slice(0, 3);

  return (
    <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
      <section className="rounded-[4px] border border-card-border bg-card px-5 py-4">
        <h2 className={sectionTitleClass}>Personal Information</h2>
        <dl className="mt-1">
          <DetailRow label="First name" value={hr.firstName} />
          <DetailRow label="Last name" value={hr.lastName} />
          <DetailRow label="Email" value={hr.email} />
          <DetailRow label="Phone" value={hr.phone || "—"} last />
        </dl>
      </section>

      <section className="rounded-[4px] border border-card-border bg-card px-5 py-4">
        <h2 className={sectionTitleClass}>Recent Important Actions</h2>
        {recent.length === 0 ? (
          <p className="mt-3 text-[13px] text-muted">No recent actions.</p>
        ) : (
          <ul className="mt-1">
            {recent.map((action, index) => {
              const last = index === recent.length - 1;
              return (
                <li
                  key={action.id}
                  className={`flex items-center justify-between gap-4 py-[11px] ${
                    last ? "" : "border-b border-card-border"
                  }`}
                >
                  <span className="text-[13px] text-[#1a1a1a]">{action.action}</span>
                  <span className="text-[13px] font-semibold text-[#1a1a1a]">
                    {action.date}
                  </span>
                </li>
              );
            })}
          </ul>
        )}
      </section>
    </div>
  );
}

function EmploymentSummary({ hr }: { hr: HrProfile }) {
  return (
    <section className="rounded-[4px] border border-card-border bg-card px-5 py-4">
      <h2 className={sectionTitleClass}>Employment Information</h2>
      <dl className="mt-1">
        <DetailRow label="HR employee ID" value={hr.employeeNo} />
        <DetailRow label="Department" value={hr.department} />
        <DetailRow label="Designation" value={hr.designation} />
        <DetailRow label="Joining date" value={hr.joinedLabel} />
        <DetailRow label="Employment status" value={hr.employmentStatus} last />
      </dl>
    </section>
  );
}

function ActivityHistoryPanel({ rows }: { rows: HrActivityRow[] }) {
  const router = useRouter();

  function openAuditLog() {
    router.push("/super-admin/audit-logs");
  }

  return (
    <section className="rounded-[4px] border border-card-border bg-card px-5 py-4">
      <h2 className={sectionTitleClass}>Activity History</h2>
      <div className="mt-3 overflow-x-auto">
        <table className="w-full min-w-[560px] border-collapse text-left">
          <thead>
            <tr className="border-b border-card-border">
              {["Date", "Action", "Module", "Affected record"].map((col) => (
                <th key={col} className={thClass}>
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.length === 0 ? (
              <tr>
                <td colSpan={4} className="py-8 text-center text-[13px] text-muted">
                  No activity recorded yet.
                </td>
              </tr>
            ) : (
              rows.map((row) => (
                <tr
                  key={row.id}
                  tabIndex={0}
                  onClick={openAuditLog}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" || event.key === " ") {
                      event.preventDefault();
                      openAuditLog();
                    }
                  }}
                  className="cursor-pointer border-b border-card-border/80 last:border-b-0 hover:bg-black/[0.02]"
                >
                  <td className={tdClass}>{row.date}</td>
                  <td className={tdClass}>{row.action}</td>
                  <td className={tdClass}>{row.module}</td>
                  <td className="py-3.5 text-[13px] text-[#1a1a1a]">{row.record}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export function HrProfileView({
  hr,
  activity,
  departments,
  designations,
}: {
  hr: HrProfile;
  activity: HrActivityRow[];
  departments: OrgDepartment[];
  designations: OrgDesignation[];
}) {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<Tab>("Overview");
  const [editing, setEditing] = useState(false);
  const [confirmDeactivate, setConfirmDeactivate] = useState(false);
  const [confirmRevoke, setConfirmRevoke] = useState(false);
  const [inviteUrl, setInviteUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>();
  const [pending, startTransition] = useTransition();

  function run(task: () => Promise<void>) {
    setError(null);
    startTransition(async () => {
      try {
        await task();
      } catch {
        setError("Something went wrong. Try again.");
      }
    });
  }

  return (
    <>
      <PageHeader
        title={`${hr.firstName} ${hr.lastName}`}
        subtitle={
          <span>
            <Link href="/super-admin/hr" className="hover:text-[#1a1a1a]">
              HR Management
            </Link>
            {` / ${hr.employeeNo}`}
          </span>
        }
        actions={
          <>
            <button
              type="button"
              onClick={() => {
                setActiveTab("Employment Details");
                setEditing(true);
              }}
              className="inline-flex h-9 items-center rounded-[4px] border border-card-border bg-card px-3.5 text-[12.5px] font-semibold text-[#1a1a1a] transition-colors hover:bg-white"
            >
              Edit
            </button>
            <button
              type="button"
              onClick={() => {
                if (hr.status === "Active") setConfirmDeactivate(true);
                else {
                  run(async () => {
                    const result = await setHrActiveAction({
                      employeeId: hr.id,
                      active: true,
                    });
                    if (!result.ok) setError(result.error ?? "Could not activate this account.");
                    else router.refresh();
                  });
                }
              }}
              className="inline-flex h-9 items-center rounded-[4px] border border-card-border bg-card px-3.5 text-[12.5px] font-semibold text-[#1a1a1a] transition-colors hover:bg-white"
            >
              {hr.status === "Active" ? "Deactivate" : "Activate"}
            </button>
          </>
        }
      />

      {error && activeTab !== "Employment Details" && activeTab !== "Permissions" ? (
        <div className="mb-3 rounded-[4px] border border-[#efcfc9] bg-[#f8e3e0] px-3.5 py-2.5 text-[12.5px] text-[#b42318]">
          {error}
        </div>
      ) : null}

      <ProfileSummary hr={hr} />

      <div className="mt-3 border-b border-card-border">
        <nav className="flex flex-wrap gap-5">
          {tabs.map((tab) => {
            const active = tab === activeTab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={`relative pb-2.5 text-[13px] transition-colors ${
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
        {activeTab === "Overview" ? <OverviewPanel hr={hr} activity={activity} /> : null}
        {activeTab === "Employment Details" ? (
          <EmploymentForm
            hr={hr}
            departments={departments}
            designations={designations}
            editing={editing}
            pending={pending}
            fieldErrors={fieldErrors}
            error={error}
            onResult={(result) => {
              if (!result.ok) {
                setError(result.error ?? "Could not save employment details.");
                setFieldErrors(result.fieldErrors);
                return;
              }
              setEditing(false);
              setFieldErrors(undefined);
              router.refresh();
            }}
          />
        ) : null}
        {activeTab === "Permissions" ? (
          <HrPermissionsPanel
            key={hr.permissions.map((item) => `${item.id}:${item.enabled}`).join("|")}
            permissions={hr.permissions}
            pending={pending}
            error={error}
            onSave={(groups) => {
              run(async () => {
                const result = await saveHrPermissionsAction({
                  employeeId: hr.id,
                  groups,
                });
                if (!result.ok) {
                  setError(result.error ?? "Could not save permissions.");
                  return;
                }
                router.refresh();
              });
            }}
          />
        ) : null}
        {activeTab === "Activity History" ? <ActivityHistoryPanel rows={activity} /> : null}
        {activeTab === "Account Security" ? (
          <AccountSecurityPanel
            hr={hr}
            pending={pending}
            onReset={() => {
              run(async () => {
                const result = await sendHrPasswordResetAction(hr.id);
                if (!result.ok || !result.inviteUrl) {
                  setError(result.error ?? "Could not create a reset link.");
                  return;
                }
                setInviteUrl(result.inviteUrl);
              });
            }}
            onRevoke={() => setConfirmRevoke(true)}
            onDeactivate={() => setConfirmDeactivate(true)}
            onUnlock={() => {
              run(async () => {
                const result = await unlockHrAction(hr.id);
                if (!result.ok) setError(result.error ?? "Could not unlock this account.");
                else router.refresh();
              });
            }}
          />
        ) : null}
      </div>

      <ConfirmDialog
        open={confirmDeactivate}
        title="Deactivate HR account"
        body={`Deactivate ${hr.firstName} ${hr.lastName}? They will be signed out until the account is activated again.`}
        confirmLabel="Deactivate"
        pending={pending}
        onClose={() => setConfirmDeactivate(false)}
        onConfirm={() => {
          run(async () => {
            const result = await setHrActiveAction({
              employeeId: hr.id,
              active: false,
              confirm: true,
            });
            setConfirmDeactivate(false);
            if (!result.ok) setError(result.error ?? "Could not deactivate this account.");
            else router.refresh();
          });
        }}
      />

      <ConfirmDialog
        open={confirmRevoke}
        title="Revoke active sessions"
        body={`Sign ${hr.firstName} ${hr.lastName} out of every device?`}
        confirmLabel="Revoke sessions"
        pending={pending}
        onClose={() => setConfirmRevoke(false)}
        onConfirm={() => {
          run(async () => {
            const result = await revokeHrSessionsAction(hr.id);
            setConfirmRevoke(false);
            if (!result.ok) setError(result.error ?? "Could not revoke sessions.");
            else router.refresh();
          });
        }}
      />

      <InviteLinkDialog
        url={inviteUrl}
        title="Password reset link"
        onClose={() => setInviteUrl(null)}
      />
    </>
  );
}

function EmploymentForm({
  hr,
  departments,
  designations,
  editing,
  pending,
  fieldErrors,
  error,
  onResult,
}: {
  hr: HrProfile;
  departments: OrgDepartment[];
  designations: OrgDesignation[];
  editing: boolean;
  pending: boolean;
  fieldErrors?: Record<string, string>;
  error?: string | null;
  onResult: (result: { ok: boolean; error?: string; fieldErrors?: Record<string, string> }) => void;
}) {
  const [departmentId, setDepartmentId] = useState(hr.departmentId ?? "");
  const [designationId, setDesignationId] = useState(hr.designationId ?? "");
  const options = designations.filter((item) => item.departmentId === departmentId);

  if (!editing) {
    return <EmploymentSummary hr={hr} />;
  }

  return (
    <section className="rounded-[4px] border border-card-border bg-card px-5 py-4">
      <h2 className={sectionTitleClass}>Employment Information</h2>
      {error ? <p className="mt-2 text-[12.5px] text-[#b42318]">{error}</p> : null}
      <form
        className="mt-1"
        onSubmit={(event) => {
          event.preventDefault();
          const formData = new FormData(event.currentTarget);
          void updateHrEmploymentAction({ ok: false }, formData).then(onResult);
        }}
      >
        <input type="hidden" name="employeeId" value={hr.id} />
        <fieldset disabled={pending} className="min-w-0">
          <dl>
            <DetailRow label="HR employee ID" value={hr.employeeNo} />
            <div className="flex items-center justify-between gap-4 border-b border-card-border py-[11px]">
              <label htmlFor="departmentId" className="text-[12.5px] text-muted">
                Department
              </label>
              <select
                id="departmentId"
                name="departmentId"
                value={departmentId}
                onChange={(event) => {
                  const nextDepartment = event.target.value;
                  setDepartmentId(nextDepartment);
                  const stillValid = designations.some(
                    (item) =>
                      item.id === designationId && item.departmentId === nextDepartment,
                  );
                  if (!stillValid) setDesignationId("");
                }}
                required
                className={selectClass}
              >
                <option value="">Select department</option>
                {departments.map((department) => (
                  <option key={department.id} value={department.id}>
                    {department.name}
                  </option>
                ))}
              </select>
            </div>
            <div className="flex items-center justify-between gap-4 border-b border-card-border py-[11px]">
              <label htmlFor="designationId" className="text-[12.5px] text-muted">
                Designation
              </label>
              <select
                id="designationId"
                name="designationId"
                value={designationId}
                onChange={(event) => setDesignationId(event.target.value)}
                required
                className={selectClass}
              >
                <option value="">Select designation</option>
                {options.map((designation) => (
                  <option key={designation.id} value={designation.id}>
                    {designation.name}
                  </option>
                ))}
              </select>
            </div>
            <div className="flex items-center justify-between gap-4 border-b border-card-border py-[11px]">
              <label htmlFor="joinDate" className="text-[12.5px] text-muted">
                Joining date
              </label>
              <input
                id="joinDate"
                type="date"
                name="joinDate"
                required
                defaultValue={hr.joined}
                className={selectClass}
              />
            </div>
            <div className="flex items-center justify-between gap-4 border-b border-card-border py-[11px]">
              <label htmlFor="phone" className="text-[12.5px] text-muted">
                Phone
              </label>
              <input id="phone" name="phone" defaultValue={hr.phone} className={selectClass} />
            </div>
            <div className="flex items-center justify-between gap-4 py-[11px]">
              <label htmlFor="employmentStatus" className="text-[12.5px] text-muted">
                Employment status
              </label>
              <input
                id="employmentStatus"
                name="employmentStatus"
                required
                defaultValue={hr.employmentStatus}
                className={selectClass}
              />
            </div>
          </dl>
          {fieldErrors?.designationId ? (
            <p className="text-[12px] text-[#b42318]">{fieldErrors.designationId}</p>
          ) : null}
          {fieldErrors?.departmentId ? (
            <p className="text-[12px] text-[#b42318]">{fieldErrors.departmentId}</p>
          ) : null}
          {fieldErrors?.joinDate ? (
            <p className="text-[12px] text-[#b42318]">{fieldErrors.joinDate}</p>
          ) : null}
          <div className="mt-3 flex justify-end">
            <button
              type="submit"
              disabled={pending}
              className="inline-flex h-9 items-center rounded-[4px] bg-accent px-3.5 text-[12px] font-bold uppercase tracking-[0.05em] text-[#1a1a1a] disabled:opacity-60"
            >
              {pending ? "Saving…" : "Save employment"}
            </button>
          </div>
        </fieldset>
      </form>
    </section>
  );
}

function AccountSecurityPanel({
  hr,
  pending,
  onReset,
  onRevoke,
  onDeactivate,
  onUnlock,
}: {
  hr: HrProfile;
  pending: boolean;
  onReset: () => void;
  onRevoke: () => void;
  onDeactivate: () => void;
  onUnlock: () => void;
}) {
  return (
    <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
      <section className="rounded-[4px] border border-card-border bg-card px-5 py-4">
        <h2 className={sectionTitleClass}>Account</h2>
        <dl className="mt-1">
          <DetailRow label="Last login" value={hr.lastLogin} />
          <DetailRow label="Failed attempts" value={hr.failedLogins} />
          <DetailRow label="Status" value={hr.locked ? "Locked" : hr.status} last />
        </dl>
      </section>

      <section className="rounded-[4px] border border-card-border bg-card px-5 py-4">
        <h2 className={sectionTitleClass}>Actions</h2>
        <div className="mt-3 space-y-2">
          <button type="button" disabled={pending} onClick={onReset} className={outlineButtonClass}>
            Send password-reset instructions
          </button>
          <button type="button" disabled={pending} onClick={onRevoke} className={outlineButtonClass}>
            Revoke active sessions
          </button>
          <button
            type="button"
            disabled={pending || hr.status !== "Active"}
            onClick={onDeactivate}
            className={outlineButtonClass}
          >
            Deactivate account
          </button>
          {hr.locked || hr.failedLogins > 0 ? (
            <button type="button" disabled={pending} onClick={onUnlock} className={outlineButtonClass}>
              Unlock account
            </button>
          ) : null}
        </div>
        <p className="mt-3 text-[12px] text-muted-light">
          Super Admin accounts are not deactivated from this screen.
        </p>
      </section>
    </div>
  );
}
