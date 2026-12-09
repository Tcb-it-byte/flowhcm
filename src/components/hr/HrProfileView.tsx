"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type ReactNode } from "react";
import { HrPermissionsPanel } from "@/components/hr/HrPermissionsPanel";
import { StatusBadge } from "@/components/hr/StatusBadge";
import { PageHeader } from "@/components/super-admin/PageHeader";
import type { HrRecord } from "@/data/hr";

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
  "flex h-9 w-full items-center justify-center rounded-[4px] border border-card-border bg-card text-[12.5px] font-semibold text-[#1a1a1a] transition-colors hover:bg-white";

const recentActions = [
  "Approved leave",
  "Corrected attendance",
  "Prepared payroll",
] as const;

const activityRows = [
  {
    date: "Dec 09",
    action: "Corrected attendance",
    module: "Attendance",
    record: "EMP-0001",
  },
  {
    date: "Dec 09",
    action: "Added employee",
    module: "Employees",
    record: "EMP-0004",
  },
  {
    date: "Dec 08",
    action: "Approved leave",
    module: "Leave",
    record: "[request]",
  },
] as const;

const accountActions = [
  "Send password-reset instructions",
  "Revoke active sessions",
  "Deactivate account",
] as const;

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

function ProfileSummary({ hr }: { hr: HrRecord }) {
  const initials = `${hr.firstName[0]}${hr.lastName[0]}`.toUpperCase();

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
            {hr.id} · {hr.department} · Last login {hr.lastLogin.toLowerCase()}
          </p>
        </div>
      </div>
    </section>
  );
}

function OverviewPanel({ hr }: { hr: HrRecord }) {
  return (
    <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
      <section className="rounded-[4px] border border-card-border bg-card px-5 py-4">
        <h2 className={sectionTitleClass}>Personal Information</h2>
        <dl className="mt-1">
          <DetailRow label="First name" value={hr.firstName} />
          <DetailRow label="Last name" value={hr.lastName} />
          <DetailRow label="Email" value="—" />
          <DetailRow label="Phone" value="—" last />
        </dl>
      </section>

      <section className="rounded-[4px] border border-card-border bg-card px-5 py-4">
        <h2 className={sectionTitleClass}>Recent Important Actions</h2>
        <ul className="mt-1">
          {recentActions.map((action, index) => {
            const last = index === recentActions.length - 1;
            return (
              <li
                key={action}
                className={`flex items-center justify-between gap-4 py-[11px] ${
                  last ? "" : "border-b border-card-border"
                }`}
              >
                <span className="text-[13px] text-[#1a1a1a]">{action}</span>
                <span className="text-[13px] font-semibold text-[#1a1a1a]">
                  [date]
                </span>
              </li>
            );
          })}
        </ul>
      </section>
    </div>
  );
}

function EmploymentPanel({ hr }: { hr: HrRecord }) {
  return (
    <section className="rounded-[4px] border border-card-border bg-card px-5 py-4">
      <h2 className={sectionTitleClass}>Employment Information</h2>
      <dl className="mt-1">
        <DetailRow label="HR employee ID" value={hr.id} />
        <DetailRow label="Department" value={hr.department} />
        <DetailRow label="Designation" value={hr.designation} />
        <DetailRow label="Joining date" value="—" />
        <DetailRow label="Employment status" value={hr.status} last />
      </dl>
    </section>
  );
}

function ActivityHistoryPanel() {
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
            {activityRows.map((row) => (
              <tr
                key={row.action}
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
                <td className="py-3.5 text-[13px] text-[#1a1a1a]">
                  {row.record}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-3 text-[12px] text-muted-light">
        Sample data. Opens the matching audit log event.
      </p>
    </section>
  );
}

function AccountSecurityPanel({ hr }: { hr: HrRecord }) {
  return (
    <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
      <section className="rounded-[4px] border border-card-border bg-card px-5 py-4">
        <h2 className={sectionTitleClass}>Account</h2>
        <dl className="mt-1">
          <DetailRow label="Last login" value={hr.lastLogin} />
          <DetailRow label="Failed attempts" value={0} />
          <DetailRow label="Status" value={hr.status} last />
        </dl>
      </section>

      <section className="rounded-[4px] border border-card-border bg-card px-5 py-4">
        <h2 className={sectionTitleClass}>Actions</h2>
        <div className="mt-3 space-y-2">
          {accountActions.map((label) => (
            <button key={label} type="button" className={outlineButtonClass}>
              {label}
            </button>
          ))}
        </div>
        <p className="mt-3 text-[12px] text-muted-light">
          Super Admin accounts are not deactivated from this screen.
        </p>
      </section>
    </div>
  );
}

export function HrProfileView({ hr }: { hr: HrRecord }) {
  const [activeTab, setActiveTab] = useState<Tab>("Overview");

  return (
    <>
      <PageHeader
        title={`${hr.firstName} ${hr.lastName}`}
        subtitle={
          <span>
            <Link href="/super-admin/hr" className="hover:text-[#1a1a1a]">
              HR Management
            </Link>
            {` / ${hr.id}`}
          </span>
        }
        actions={
          <>
            <button
              type="button"
              className="inline-flex h-9 items-center rounded-[4px] border border-card-border bg-card px-3.5 text-[12.5px] font-semibold text-[#1a1a1a] transition-colors hover:bg-white"
            >
              Edit
            </button>
            <button
              type="button"
              className="inline-flex h-9 items-center rounded-[4px] border border-card-border bg-card px-3.5 text-[12.5px] font-semibold text-[#1a1a1a] transition-colors hover:bg-white"
            >
              {hr.status === "Active" ? "Deactivate" : "Activate"}
            </button>
          </>
        }
      />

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
        {activeTab === "Overview" ? <OverviewPanel hr={hr} /> : null}
        {activeTab === "Employment Details" ? (
          <EmploymentPanel hr={hr} />
        ) : null}
        {activeTab === "Permissions" ? <HrPermissionsPanel /> : null}
        {activeTab === "Activity History" ? <ActivityHistoryPanel /> : null}
        {activeTab === "Account Security" ? (
          <AccountSecurityPanel hr={hr} />
        ) : null}
      </div>
    </>
  );
}
