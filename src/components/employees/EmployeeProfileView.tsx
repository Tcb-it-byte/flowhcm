"use client";

import Link from "next/link";
import { useState, type ReactNode } from "react";
import { Lock } from "lucide-react";
import { AttendanceStatusBadge } from "@/components/attendance/AttendanceStatusBadge";
import { EmployeeStatusBadge } from "@/components/employees/EmployeeStatusBadge";
import { PerformanceDeductionsPanel } from "@/components/employees/PerformanceDeductionsPanel";
import { LeaveStatCard } from "@/components/leave/LeaveStatCard";
import { LeaveStatusBadge } from "@/components/leave/LeaveStatusBadge";
import { RestrictionBanner } from "@/components/shared/RestrictionBanner";
import { PageHeader } from "@/components/super-admin/PageHeader";
import type { EmployeeRecord } from "@/data/employees";

const tabs = [
  { id: "personal", label: "Personal Details", locked: false },
  { id: "employment", label: "Employment", locked: false },
  { id: "attendance", label: "Attendance", locked: false },
  { id: "leave", label: "Leave History", locked: false },
  { id: "salary", label: "Salary & Payroll (restricted)", locked: true },
  { id: "documents", label: "Documents", locked: false },
  { id: "activity", label: "Activity History", locked: false },
  { id: "performance", label: "Performance & Deductions", locked: false },
  { id: "account", label: "Account", locked: false },
] as const;

type TabId = (typeof tabs)[number]["id"];

const sectionTitleClass =
  "text-[12px] font-bold uppercase tracking-[0.06em] text-[#1a1a1a]";

const thClass =
  "py-2.5 pr-4 text-[10.5px] font-semibold uppercase tracking-[0.08em] text-muted last:pr-0";

const tdClass = "py-3.5 pr-4 text-[13px] text-[#1a1a1a] last:pr-0";

const filterClass =
  "h-9 w-full rounded-[4px] border border-card-border bg-white px-3 text-[13px] text-[#1a1a1a] outline-none focus:border-accent";

const outlineButtonClass =
  "flex h-9 w-full items-center justify-center rounded-[4px] border border-card-border bg-card text-[12.5px] font-semibold text-[#1a1a1a] transition-colors hover:bg-white";

const attendanceRows = [
  {
    date: "Dec 09",
    checkIn: "08:55",
    breakTime: "30 min",
    checkOut: "17:10",
    netHours: "[hrs]",
    status: "Present" as const,
  },
  {
    date: "Dec 08",
    checkIn: "09:15",
    breakTime: "30 min",
    checkOut: "17:05",
    netHours: "[hrs]",
    status: "Late" as const,
  },
];

const leaveRows = [
  {
    type: "Annual",
    dates: "Dec 12-14",
    status: "Pending" as const,
    decidedBy: "—",
  },
  {
    type: "Sick",
    dates: "Dec 09",
    status: "Approved" as const,
    decidedBy: "HR",
  },
];

const previousPayroll = [
  { period: "Nov 2026", net: "$4,500" },
  { period: "Oct 2026", net: "[amount]" },
];

const employeeDocuments = [
  { name: "[file name]", type: "ID", uploaded: "[date]" },
  { name: "[file name]", type: "Contract", uploaded: "[date]" },
];

const recordChanges = [
  {
    date: "Dec 09",
    user: "HR",
    change: "Updated profile",
    beforeAfter: "[before] → [after]",
  },
  {
    date: "Dec 01",
    user: "Super Admin",
    change: "Changed reporting manager",
    beforeAfter: "[before] → [after]",
  },
];

const accountControls = [
  "Activate account",
  "Deactivate account",
  "Force password reset",
  "Revoke active sessions",
] as const;

function displayValue(value: string | null | undefined) {
  return value && value.trim() ? value : "—";
}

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

function RecordActions() {
  return (
    <span className="whitespace-nowrap text-[13px] font-semibold">
      <button type="button" className="text-accent hover:text-accent-hover">
        View
      </button>
      <span className="text-accent"> · </span>
      <button type="button" className="text-accent hover:text-accent-hover">
        Download
      </button>
    </span>
  );
}

function PersonalDetailsPanel({ employee }: { employee: EmployeeRecord }) {
  return (
    <div className="grid grid-cols-1 gap-3 xl:grid-cols-3">
      <section className="rounded-[4px] border border-card-border bg-card px-5 py-4">
        <h2 className={sectionTitleClass}>Personal Details</h2>
        <dl className="mt-1">
          <DetailRow label="Full legal name" value={employee.name} />
          <DetailRow
            label="Date of birth"
            value={displayValue(employee.dateOfBirth)}
          />
          <DetailRow
            label="Personal email"
            value={displayValue(employee.personalEmail)}
          />
          <DetailRow label="Phone" value={displayValue(employee.phone)} />
          <DetailRow label="Address" value={displayValue(employee.address)} />
          <DetailRow
            label="Emergency contact"
            value={displayValue(employee.emergencyContact)}
            last
          />
        </dl>
      </section>

      <section className="rounded-[4px] border border-card-border bg-card px-5 py-4">
        <h2 className={sectionTitleClass}>Employment Details</h2>
        <dl className="mt-1">
          <DetailRow label="Employee ID" value={employee.id} />
          <DetailRow label="Job title" value={employee.jobTitle} />
          <DetailRow label="Department" value={employee.department} />
          <DetailRow
            label="Reporting manager"
            value={displayValue(employee.reportingManager)}
          />
          <DetailRow
            label="Employment type"
            value={displayValue(employee.profileEmploymentType)}
          />
          <DetailRow
            label="Status"
            value={<EmployeeStatusBadge status={employee.status} />}
            last
          />
        </dl>
      </section>

      <section className="rounded-[4px] border border-card-border bg-card px-5 py-4">
        <h2 className={sectionTitleClass}>Account Controls</h2>
        <div className="mt-3 space-y-2">
          <button type="button" className={outlineButtonClass}>
            Force password reset
          </button>
          <button type="button" className={outlineButtonClass}>
            Revoke active sessions
          </button>
          <button type="button" className={outlineButtonClass}>
            Deactivate account
          </button>
        </div>

        <dl className="mt-4 space-y-2.5">
          <div className="flex items-center justify-between gap-3">
            <dt className="text-[12.5px] text-muted">Last login</dt>
            <dd className="text-[13px] font-semibold text-[#1a1a1a]">
              {displayValue(employee.lastLogin)}
            </dd>
          </div>
          <div className="flex items-center justify-between gap-3">
            <dt className="text-[12.5px] text-muted">Failed attempts</dt>
            <dd className="text-[13px] font-semibold text-[#1a1a1a]">
              {employee.failedAttempts}
            </dd>
          </div>
        </dl>

        <p className="mt-4 text-[11.5px] leading-snug text-muted">
          Deactivation keeps attendance and payroll history.
        </p>
      </section>
    </div>
  );
}

function EmploymentPanel({ employee }: { employee: EmployeeRecord }) {
  return (
    <section className="rounded-[4px] border border-card-border bg-card px-5 py-4">
      <h2 className={sectionTitleClass}>Employment Details</h2>
      <dl className="mt-1">
        <DetailRow label="Employee ID" value={employee.id} />
        <DetailRow label="Job title" value={employee.jobTitle} />
        <DetailRow label="Department" value={employee.department} />
        <DetailRow label="Reporting manager" value="—" />
        <DetailRow label="Employment type" value="—" />
        <DetailRow label="Joining date" value="—" />
        <DetailRow label="Contract end date" value="— (if applicable)" />
        <DetailRow label="Work location" value="—" />
        <DetailRow
          label="Employment status"
          value={<EmployeeStatusBadge status={employee.status} />}
          last
        />
      </dl>
    </section>
  );
}

function AttendancePanel() {
  return (
    <div className="space-y-3">
      <section className="rounded-[4px] border border-card-border bg-card px-4 py-3.5">
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          <label className="block">
            <span className="mb-1.5 block text-[10.5px] font-semibold uppercase tracking-[0.08em] text-muted">
              Month
            </span>
            <select defaultValue="All" className={filterClass}>
              <option value="All">All</option>
            </select>
          </label>
          <label className="block">
            <span className="mb-1.5 block text-[10.5px] font-semibold uppercase tracking-[0.08em] text-muted">
              Status
            </span>
            <select defaultValue="All" className={filterClass}>
              <option value="All">All</option>
            </select>
          </label>
        </div>
      </section>

      <section className="rounded-[4px] border border-card-border bg-card px-5 py-4">
        <h2 className={sectionTitleClass}>Attendance Records</h2>
        <div className="mt-3 overflow-x-auto">
          <table className="w-full min-w-[640px] border-collapse text-left">
            <thead>
              <tr className="border-b border-card-border">
                {["Date", "Check-in", "Break", "Check-out", "Net hours", "Status"].map(
                  (col) => (
                    <th key={col} className={thClass}>
                      {col}
                    </th>
                  ),
                )}
              </tr>
            </thead>
            <tbody>
              {attendanceRows.map((row) => (
                <tr
                  key={row.date}
                  className="border-b border-card-border/80 last:border-b-0"
                >
                  <td className={tdClass}>{row.date}</td>
                  <td className={tdClass}>{row.checkIn}</td>
                  <td className={tdClass}>{row.breakTime}</td>
                  <td className={tdClass}>{row.checkOut}</td>
                  <td className={tdClass}>{row.netHours}</td>
                  <td className="py-3.5">
                    <AttendanceStatusBadge status={row.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-[12px] text-muted-light">
          Click a row for the full attendance detail.
        </p>
      </section>
    </div>
  );
}

function LeaveHistoryPanel() {
  return (
    <div className="space-y-3">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <LeaveStatCard label="Annual Balance" value="[n]" />
        <LeaveStatCard label="Sick Balance" value="[n]" />
        <LeaveStatCard label="Taken This Year" value="[n]" />
      </div>

      <section className="rounded-[4px] border border-card-border bg-card px-5 py-4">
        <h2 className={sectionTitleClass}>Leave History</h2>
        <div className="mt-3 overflow-x-auto">
          <table className="w-full min-w-[520px] border-collapse text-left">
            <thead>
              <tr className="border-b border-card-border">
                {["Type", "Dates", "Status", "Decided by"].map((col) => (
                  <th key={col} className={thClass}>
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {leaveRows.map((row) => (
                <tr
                  key={row.type}
                  className="border-b border-card-border/80 last:border-b-0"
                >
                  <td className={tdClass}>{row.type}</td>
                  <td className={tdClass}>{row.dates}</td>
                  <td className="py-3.5 pr-4">
                    <LeaveStatusBadge status={row.status} />
                  </td>
                  <td className="py-3.5 text-[13px] text-[#1a1a1a]">
                    {row.decidedBy}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

function SalaryPanel() {
  return (
    <div className="space-y-3">
      <RestrictionBanner>
        Restricted: salary data needs the separate salary permission.
      </RestrictionBanner>

      <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
        <section className="rounded-[4px] border border-card-border bg-card px-5 py-4">
          <h2 className={sectionTitleClass}>Current Compensation</h2>
          <dl className="mt-1">
            <DetailRow label="Current salary" value="[amount]" />
            <DetailRow label="Allowances" value="[amount]" />
            <DetailRow label="Deductions" value="[amount]" last />
          </dl>
        </section>

        <section className="rounded-[4px] border border-card-border bg-card px-5 py-4">
          <h2 className={sectionTitleClass}>Compensation History</h2>
          <div className="mt-3 overflow-x-auto">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="border-b border-card-border">
                  {["Effective", "Salary"].map((col) => (
                    <th key={col} className={thClass}>
                      {col}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className={tdClass}>[date]</td>
                  <td className="py-3.5 text-[13px] text-[#1a1a1a]">[amount]</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
      </div>

      <section className="rounded-[4px] border border-card-border bg-card px-5 py-4">
        <h2 className={sectionTitleClass}>Previous Payroll and Payslips</h2>
        <div className="mt-3 overflow-x-auto">
          <table className="w-full min-w-[480px] border-collapse text-left">
            <thead>
              <tr className="border-b border-card-border">
                {["Period", "Net", "Payslip"].map((col) => (
                  <th key={col} className={thClass}>
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {previousPayroll.map((row) => (
                <tr
                  key={row.period}
                  className="border-b border-card-border/80 last:border-b-0"
                >
                  <td className={tdClass}>{row.period}</td>
                  <td className={tdClass}>{row.net}</td>
                  <td className="py-3.5">
                    <RecordActions />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

function DocumentsPanel() {
  return (
    <div className="space-y-3">
      <section className="rounded-[4px] border border-card-border bg-card px-5 py-4">
        <h2 className={sectionTitleClass}>Documents</h2>
        <div className="mt-3 overflow-x-auto">
          <table className="w-full min-w-[520px] border-collapse text-left">
            <thead>
              <tr className="border-b border-card-border">
                {["Document", "Type", "Uploaded", "Actions"].map((col) => (
                  <th key={col} className={thClass}>
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {employeeDocuments.map((row, index) => (
                <tr
                  key={`${row.type}-${index}`}
                  className="border-b border-card-border/80 last:border-b-0"
                >
                  <td className={tdClass}>{row.name}</td>
                  <td className={tdClass}>{row.type}</td>
                  <td className={tdClass}>{row.uploaded}</td>
                  <td className="py-3.5">
                    <RecordActions />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-[12px] text-muted-light">
          Private storage with controlled access.
        </p>
      </section>

      <button
        type="button"
        className="flex min-h-[96px] w-full items-center justify-center rounded-[4px] border border-dashed border-card-border text-[13px] text-muted transition-colors hover:bg-white"
      >
        Upload document
      </button>
    </div>
  );
}

function ActivityPanel() {
  return (
    <section className="rounded-[4px] border border-card-border bg-card px-5 py-4">
      <h2 className={sectionTitleClass}>Changes to This Record</h2>
      <div className="mt-3 overflow-x-auto">
        <table className="w-full min-w-[640px] border-collapse text-left">
          <thead>
            <tr className="border-b border-card-border">
              {["Date", "User", "Change", "Before → After"].map((col) => (
                <th key={col} className={thClass}>
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {recordChanges.map((row) => (
              <tr
                key={row.date}
                className="border-b border-card-border/80 last:border-b-0"
              >
                <td className={tdClass}>{row.date}</td>
                <td className={`${tdClass} font-semibold`}>{row.user}</td>
                <td className={tdClass}>{row.change}</td>
                <td className="py-3.5 text-[13px] text-[#1a1a1a]">
                  {row.beforeAfter}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

function AccountPanel({ employee }: { employee: EmployeeRecord }) {
  return (
    <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
      <section className="rounded-[4px] border border-card-border bg-card px-5 py-4">
        <h2 className={sectionTitleClass}>Account Controls</h2>
        <div className="mt-3 space-y-2">
          {accountControls.map((label) => (
            <button key={label} type="button" className={outlineButtonClass}>
              {label}
            </button>
          ))}
        </div>
        <p className="mt-3 text-[12px] text-muted-light">
          Deactivation never deletes history.
        </p>
      </section>

      <section className="rounded-[4px] border border-card-border bg-card px-5 py-4">
        <h2 className={sectionTitleClass}>Sign-in</h2>
        <dl className="mt-1">
          <DetailRow
            label="Last login"
            value={displayValue(employee.lastLogin)}
          />
          <DetailRow
            label="Failed login attempts"
            value={employee.failedAttempts}
            last
          />
        </dl>
      </section>
    </div>
  );
}

export function EmployeeProfileView({
  employee,
}: {
  employee: EmployeeRecord;
}) {
  const [activeTab, setActiveTab] = useState<TabId>("personal");

  return (
    <>
      <PageHeader
        title={employee.name}
        subtitle={
          <span>
            <Link
              href="/super-admin/employees"
              className="hover:text-[#1a1a1a]"
            >
              Employee Management
            </Link>
            {` / ${employee.id} · ${employee.jobTitle}`}
          </span>
        }
        actions={
          activeTab === "performance" ? (
            <>
              <button
                type="button"
                className="inline-flex h-9 items-center rounded-[4px] border border-card-border bg-card px-3.5 text-[12.5px] font-semibold text-[#1a1a1a] transition-colors hover:bg-white"
              >
                Waive a deduction
              </button>
              <button
                type="button"
                className="inline-flex h-9 items-center rounded-[4px] border border-card-border bg-card px-3.5 text-[12.5px] font-semibold text-[#1a1a1a] transition-colors hover:bg-white"
              >
                Export
              </button>
            </>
          ) : (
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
                {employee.status === "Inactive" ? "Activate" : "Deactivate"}
              </button>
            </>
          )
        }
      />

      <div className="border-b border-card-border">
        <nav className="flex flex-wrap gap-x-5 gap-y-0">
          {tabs.map((tab) => {
            const active = tab.id === activeTab;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`relative inline-flex items-center gap-1.5 pb-2.5 pt-0.5 text-[13px] transition-colors ${
                  active
                    ? "font-semibold text-[#1a1a1a]"
                    : "font-medium text-muted hover:text-[#1a1a1a]"
                }`}
              >
                {tab.label}
                {tab.locked ? (
                  <Lock
                    className="h-3 w-3 text-muted-light"
                    strokeWidth={2}
                    aria-hidden
                  />
                ) : null}
                {active ? (
                  <span className="absolute inset-x-0 -bottom-px h-[2px] bg-accent" />
                ) : null}
              </button>
            );
          })}
        </nav>
      </div>

      <div className="mt-3 pb-2">
        {activeTab === "personal" ? (
          <PersonalDetailsPanel employee={employee} />
        ) : null}
        {activeTab === "employment" ? (
          <EmploymentPanel employee={employee} />
        ) : null}
        {activeTab === "attendance" ? <AttendancePanel /> : null}
        {activeTab === "leave" ? <LeaveHistoryPanel /> : null}
        {activeTab === "salary" ? <SalaryPanel /> : null}
        {activeTab === "documents" ? <DocumentsPanel /> : null}
        {activeTab === "activity" ? <ActivityPanel /> : null}
        {activeTab === "performance" ? <PerformanceDeductionsPanel /> : null}
        {activeTab === "account" ? <AccountPanel employee={employee} /> : null}
      </div>
    </>
  );
}
