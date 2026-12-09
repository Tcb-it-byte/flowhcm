"use client";

import { useMemo, useState, type ReactNode } from "react";
import { LeaveStatCard } from "@/components/leave/LeaveStatCard";
import { LeaveStatusBadge } from "@/components/leave/LeaveStatusBadge";
import { PageHeader } from "@/components/super-admin/PageHeader";
import {
  leaveApprovalHistory,
  leaveBalances,
  leaveCalendarMonth,
  leaveDepartments,
  leaveDetailBalance,
  leaveOnLeave,
  leaveOverrideNote,
  leavePolicyForm,
  leaveRequests,
  leaveStats,
  leaveTypeLabels,
  type LeaveRequest,
  type LeaveRequestStatus,
} from "@/data/leave";

const tabs = ["Overview", "Requests", "Calendar", "Balances", "Policies"] as const;
type Tab = (typeof tabs)[number];

const fieldClass =
  "h-9 w-full rounded-[4px] border border-card-border bg-white px-3 text-[13px] text-[#1a1a1a] outline-none focus:border-accent";

const labelClass =
  "mb-1.5 block text-[10.5px] font-semibold uppercase tracking-[0.08em] text-muted";

const outlineButton =
  "inline-flex h-9 items-center rounded-[4px] border border-card-border bg-card px-3.5 text-[12.5px] font-semibold text-[#1a1a1a] transition-colors hover:bg-white";

const goldButton =
  "inline-flex h-9 items-center rounded-[4px] bg-accent px-3.5 text-[12px] font-bold uppercase tracking-[0.05em] text-[#1a1a1a] transition-colors hover:bg-accent-hover";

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

function PolicyField({
  label,
  value,
  select = false,
}: {
  label: string;
  value: string;
  select?: boolean;
}) {
  return (
    <label className="block">
      <span className={labelClass}>{label}</span>
      {select ? (
        <select className={fieldClass} value={value} onChange={() => undefined}>
          <option value={value}>{value}</option>
        </select>
      ) : (
        <input className={fieldClass} value={value} readOnly />
      )}
    </label>
  );
}

function RequestTable({
  rows,
  onView,
}: {
  rows: readonly LeaveRequest[];
  onView?: (row: LeaveRequest) => void;
}) {
  return (
    <div className="mt-3 overflow-x-auto">
      <table className="w-full min-w-[560px] border-collapse text-left">
        <thead>
          <tr className="border-b border-card-border">
            {["Employee", "Type", "Dates", "Status", ...(onView ? ["Actions"] : [])].map(
              (col) => (
                <th
                  key={col}
                  className="py-2.5 pr-4 text-[10.5px] font-semibold uppercase tracking-[0.08em] text-muted last:pr-0"
                >
                  {col}
                </th>
              ),
            )}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr
              key={`${row.employee}-${row.dates}`}
              className="border-b border-card-border/80 last:border-b-0"
            >
              <td className="py-3.5 pr-4 text-[13px] font-semibold text-[#1a1a1a]">
                {row.employee}
              </td>
              <td className="py-3.5 pr-4 text-[13px] text-[#1a1a1a]">{row.type}</td>
              <td className="py-3.5 pr-4 text-[13px] text-[#1a1a1a]">{row.dates}</td>
              <td className="py-3.5 pr-4">
                <LeaveStatusBadge status={row.status} />
              </td>
              {onView ? (
                <td className="py-3.5">
                  {row.status === "Pending" ? (
                    <div className="flex items-center gap-1 text-[12.5px] font-semibold text-accent">
                      <button
                        type="button"
                        onClick={() => onView(row)}
                        className="hover:text-accent-hover"
                      >
                        View
                      </button>
                      <span className="text-muted-light">·</span>
                      <button type="button" className="hover:text-accent-hover">
                        Approve
                      </button>
                      <span className="text-muted-light">·</span>
                      <button type="button" className="hover:text-accent-hover">
                        Reject
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => onView(row)}
                      className="text-[12.5px] font-semibold text-accent hover:text-accent-hover"
                    >
                      View
                    </button>
                  )}
                </td>
              ) : null}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function DepartmentSelect({
  value,
  onChange,
}: {
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <label className="block">
      <span className={labelClass}>Department</span>
      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className={fieldClass}
      >
        <option value="All">All</option>
        {leaveDepartments.map((item) => (
          <option key={item} value={item}>
            {item}
          </option>
        ))}
      </select>
    </label>
  );
}

function LeaveMonthGrid({ requests }: { requests: readonly LeaveRequest[] }) {
  const dayMarks = useMemo(() => {
    const marks = new Map<number, LeaveRequestStatus>();
    for (const request of requests) {
      if (request.status === "Rejected") continue;
      for (const day of request.calendarDays) {
        marks.set(day, request.status);
      }
    }
    return marks;
  }, [requests]);

  const cells: Array<number | null> = [];
  for (let i = 0; i < leaveCalendarMonth.firstWeekday; i += 1) {
    cells.push(null);
  }
  for (let day = 1; day <= leaveCalendarMonth.daysInMonth; day += 1) {
    cells.push(day);
  }
  while (cells.length % 7 !== 0) {
    cells.push(null);
  }

  const weeks: Array<Array<number | null>> = [];
  for (let i = 0; i < cells.length; i += 7) {
    weeks.push(cells.slice(i, i + 7));
  }

  return (
    <div className="mt-3">
      <div className="grid grid-cols-7 gap-1.5">
        {["S", "M", "T", "W", "T", "F", "S"].map((label, index) => (
          <div
            key={`${label}-${index}`}
            className="py-1 text-center text-[10.5px] font-semibold uppercase tracking-[0.06em] text-muted"
          >
            {label}
          </div>
        ))}
      </div>
      <div className="mt-1 space-y-1.5">
        {weeks.map((week, weekIndex) => (
          <div key={weekIndex} className="grid grid-cols-7 gap-1.5">
            {week.map((day, dayIndex) => {
              if (day === null) {
                return <div key={`empty-${weekIndex}-${dayIndex}`} />;
              }
              const mark = dayMarks.get(day);
              const markClass =
                mark === "Approved"
                  ? "bg-accent text-[#1a1a1a]"
                  : mark === "Pending"
                    ? "bg-[#f3ecd0] text-[#1a1a1a]"
                    : "bg-transparent text-[#1a1a1a]";
              return (
                <div
                  key={day}
                  className={`flex h-9 items-center justify-center rounded-[4px] text-[13px] font-medium ${markClass}`}
                >
                  {day}
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}

function OverviewPanel() {
  return (
    <>
      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 xl:grid-cols-5">
        <LeaveStatCard label="Total Requests" value={leaveStats.totalRequests} />
        <LeaveStatCard label="Pending" value={leaveStats.pending} />
        <LeaveStatCard label="Approved" value={leaveStats.approved} />
        <LeaveStatCard label="Rejected" value={leaveStats.rejected} />
        <LeaveStatCard label="On Leave Now" value={leaveStats.onLeaveNow} />
      </div>
      <section className="mt-2.5 rounded-[4px] border border-card-border bg-card px-5 py-4">
        <h2 className="text-[12px] font-bold uppercase tracking-[0.06em] text-[#1a1a1a]">
          Latest Requests
        </h2>
        <RequestTable rows={leaveRequests} />
        <p className="mt-3 text-[12px] text-muted-light">Sample data.</p>
      </section>
    </>
  );
}

function RequestsPanel({ onView }: { onView: (row: LeaveRequest) => void }) {
  return (
    <section className="rounded-[4px] border border-card-border bg-card px-5 py-4">
      <h2 className="text-[12px] font-bold uppercase tracking-[0.06em] text-[#1a1a1a]">
        Leave Requests
      </h2>
      <RequestTable rows={leaveRequests} onView={onView} />
      <p className="mt-3 text-[12px] text-muted-light">Sample data.</p>
    </section>
  );
}

function CalendarPanel() {
  const [department, setDepartment] = useState("All");
  const departmentByEmployee = useMemo(
    () => new Map(leaveRequests.map((request) => [request.employee, request.department])),
    [],
  );
  const requests = useMemo(
    () =>
      leaveRequests.filter(
        (request) => department === "All" || request.department === department,
      ),
    [department],
  );
  const onLeave = leaveOnLeave.filter((item) => {
    if (department === "All") return true;
    return departmentByEmployee.get(item.employee) === department;
  });

  return (
    <div className="grid grid-cols-1 gap-3 xl:grid-cols-[minmax(0,1.55fr)_minmax(260px,1fr)]">
      <section className="rounded-[4px] border border-card-border bg-card px-5 py-4">
        <h2 className="text-[12px] font-bold uppercase tracking-[0.06em] text-[#1a1a1a]">
          {leaveCalendarMonth.label}
        </h2>
        <LeaveMonthGrid requests={requests} />
        <p className="mt-3 text-[12px] text-muted-light">
          Gold: approved. Pale: pending.
        </p>
      </section>
      <section className="rounded-[4px] border border-card-border bg-card px-5 py-4">
        <h2 className="text-[12px] font-bold uppercase tracking-[0.06em] text-[#1a1a1a]">
          On Leave
        </h2>
        <ul className="mt-1">
          {onLeave.map((item, index) => (
            <li
              key={item.employee}
              className={`flex items-center justify-between gap-3 py-[11px] ${
                index === onLeave.length - 1 ? "" : "border-b border-card-border"
              }`}
            >
              <span className="text-[13px] font-medium text-[#1a1a1a]">
                {item.employee}
              </span>
              <span className="text-[13px] font-semibold text-[#1a1a1a]">
                {item.dates}
              </span>
            </li>
          ))}
        </ul>
        <div className="mt-4 border-t border-card-border pt-3">
          <DepartmentSelect value={department} onChange={setDepartment} />
        </div>
      </section>
    </div>
  );
}

function BalancesPanel() {
  const [search, setSearch] = useState("");
  const [department, setDepartment] = useState("All");
  const rows = useMemo(() => {
    const query = search.trim().toLowerCase();
    return leaveBalances.filter((row) => {
      const matchesSearch = !query || row.employee.toLowerCase().includes(query);
      const matchesDepartment =
        department === "All" || row.department === department;
      return matchesSearch && matchesDepartment;
    });
  }, [search, department]);

  return (
    <>
      <section className="rounded-[4px] border border-card-border bg-card px-4 py-3.5">
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          <label className="block">
            <span className={labelClass}>Search</span>
            <input
              type="text"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search"
              className={`${fieldClass} placeholder:text-muted-light`}
            />
          </label>
          <DepartmentSelect value={department} onChange={setDepartment} />
        </div>
      </section>
      <section className="mt-2.5 rounded-[4px] border border-card-border bg-card px-5 py-4">
        <h2 className="text-[12px] font-bold uppercase tracking-[0.06em] text-[#1a1a1a]">
          Balances
        </h2>
        <div className="mt-3 overflow-x-auto">
          <table className="w-full min-w-[640px] border-collapse text-left">
            <thead>
              <tr className="border-b border-card-border">
                {[
                  "Employee",
                  "Annual",
                  "Sick",
                  "Personal",
                  "Unpaid",
                  "Emergency",
                ].map((col) => (
                  <th
                    key={col}
                    className="py-2.5 pr-4 text-[10.5px] font-semibold uppercase tracking-[0.08em] text-muted last:pr-0"
                  >
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr
                  key={row.employee}
                  className="border-b border-card-border/80 last:border-b-0"
                >
                  <td className="py-3.5 pr-4 text-[13px] font-semibold text-[#1a1a1a]">
                    {row.employee}
                  </td>
                  <td className="py-3.5 pr-4 text-[13px] text-[#1a1a1a]">
                    {row.annual}
                  </td>
                  <td className="py-3.5 pr-4 text-[13px] text-[#1a1a1a]">
                    {row.sick}
                  </td>
                  <td className="py-3.5 pr-4 text-[13px] text-[#1a1a1a]">
                    {row.personal}
                  </td>
                  <td className="py-3.5 pr-4 text-[13px] text-[#1a1a1a]">
                    {row.unpaid}
                  </td>
                  <td className="py-3.5 text-[13px] text-[#1a1a1a]">
                    {row.emergency}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}

function PoliciesPanel() {
  const [selected, setSelected] = useState<string>(leaveTypeLabels[0]);
  const paidValue = selected === "Annual leave" ? leavePolicyForm.paid : "Select";

  return (
    <div className="grid grid-cols-1 gap-2.5 lg:grid-cols-[240px_minmax(0,1fr)]">
      <section className="rounded-[4px] border border-card-border bg-card px-3 py-4">
        <h2 className="px-2 text-[12px] font-bold uppercase tracking-[0.06em] text-[#1a1a1a]">
          Leave Types
        </h2>
        <nav className="mt-2 space-y-0.5">
          {leaveTypeLabels.map((type) => {
            const active = type === selected;
            return (
              <button
                key={type}
                type="button"
                onClick={() => setSelected(type)}
                className={`flex w-full items-center rounded-[4px] px-2.5 py-2 text-left text-[13px] transition-colors ${
                  active
                    ? "bg-[#f3ecd0] font-semibold text-[#1a1a1a]"
                    : "font-medium text-[#4a4a4a] hover:bg-black/[0.03]"
                }`}
              >
                {type}
              </button>
            );
          })}
        </nav>
      </section>
      <section className="rounded-[4px] border border-card-border bg-card px-5 py-4">
        <h2 className="text-[12px] font-bold uppercase tracking-[0.06em] text-[#1a1a1a]">
          {selected}
        </h2>
        <div className="mt-4 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
          <PolicyField
            label="Annual Allowance"
            value={leavePolicyForm.allowance}
          />
          <PolicyField
            label="Accrual Method"
            value={leavePolicyForm.accrual}
            select
          />
          <PolicyField
            label="Carry-forward Rules"
            value={leavePolicyForm.carryForward}
          />
          <PolicyField
            label="Maximum Consecutive Days"
            value={leavePolicyForm.maxConsecutive}
          />
          <PolicyField
            label="Notice Requirements"
            value={leavePolicyForm.notice}
          />
          <PolicyField
            label="Eligibility Period"
            value={leavePolicyForm.eligibility}
          />
          <PolicyField label="Paid or Unpaid" value={paidValue} select />
          <PolicyField
            label="Approval Routing"
            value={leavePolicyForm.approvalRouting}
            select
          />
        </div>
      </section>
    </div>
  );
}

function LeaveRequestDetail({
  request,
  onBack,
}: {
  request: LeaveRequest;
  onBack: () => void;
}) {
  return (
    <>
      <PageHeader
        title="Leave Request"
        subtitle={
          <span>
            <button
              type="button"
              onClick={onBack}
              className="hover:text-[#1a1a1a]"
            >
              Leave
            </button>
            {` / ${request.employee} / ${request.type}`}
          </span>
        }
        actions={
          <>
            <button type="button" className={outlineButton}>
              Reject
            </button>
            <button type="button" className={goldButton}>
              Approve
            </button>
          </>
        }
      />
      <div className="grid grid-cols-1 gap-3 pb-2 xl:grid-cols-[minmax(0,1.2fr)_minmax(280px,1fr)]">
        <section className="rounded-[4px] border border-card-border bg-card px-5 py-4">
          <h2 className="text-[12px] font-bold uppercase tracking-[0.06em] text-[#1a1a1a]">
            Request
          </h2>
          <dl className="mt-1">
            <DetailRow label="Employee" value={request.employee} />
            <DetailRow label="Type" value={request.type} />
            <DetailRow label="Dates" value={request.dates} />
            <DetailRow
              label="Status"
              value={<LeaveStatusBadge status={request.status} />}
            />
            <DetailRow label="Balance after" value={leaveDetailBalance} last />
          </dl>
        </section>
        <div className="space-y-3">
          <section className="rounded-[4px] border border-card-border bg-card px-5 py-4">
            <h2 className="text-[12px] font-bold uppercase tracking-[0.06em] text-[#1a1a1a]">
              Approval History
            </h2>
            <div className="mt-3 overflow-x-auto">
              <table className="w-full border-collapse text-left">
                <thead>
                  <tr className="border-b border-card-border">
                    {["Date", "By", "Decision"].map((col) => (
                      <th
                        key={col}
                        className="py-2.5 pr-4 text-[10.5px] font-semibold uppercase tracking-[0.08em] text-muted last:pr-0"
                      >
                        {col}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {leaveApprovalHistory.map((entry) => (
                    <tr key={`${entry.date}-${entry.event}`}>
                      <td className="py-3.5 pr-4 text-[13px] text-[#1a1a1a]">
                        {entry.date}
                      </td>
                      <td className="py-3.5 pr-4 text-[13px] font-semibold text-[#1a1a1a]">
                        {entry.actor}
                      </td>
                      <td className="py-3.5 text-[13px] text-[#1a1a1a]">
                        {entry.event}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-[12px] text-muted-light">
              {leaveOverrideNote}
            </p>
          </section>
          <section className="rounded-[4px] border border-card-border bg-card px-5 py-4">
            <h2 className="text-[12px] font-bold uppercase tracking-[0.06em] text-[#1a1a1a]">
              Override
            </h2>
            <label className="mt-3 block">
              <span className={labelClass}>Reason</span>
              <input type="text" className={fieldClass} />
            </label>
          </section>
        </div>
      </div>
    </>
  );
}

export function LeaveManagementView() {
  const [activeTab, setActiveTab] = useState<Tab>("Overview");
  const [selected, setSelected] = useState<LeaveRequest | null>(null);

  if (selected) {
    return (
      <LeaveRequestDetail request={selected} onBack={() => setSelected(null)} />
    );
  }

  const title =
    activeTab === "Calendar"
      ? "Leave Calendar"
      : activeTab === "Balances"
        ? "Leave Balances"
        : activeTab === "Policies"
          ? "Leave Types and Policies"
          : "Leave Management";

  const subtitle =
    activeTab === "Overview" || activeTab === "Requests"
      ? "Organization-wide leave oversight"
      : activeTab === "Calendar"
        ? "Approved leave, pending requests and department absences"
        : activeTab === "Balances"
          ? "Balance changes are transaction-based"
          : "Annual, sick, personal, unpaid, emergency";

  return (
    <>
      <PageHeader
        title={title}
        subtitle={subtitle}
        actions={
          activeTab === "Policies" ? (
            <button type="button" className={goldButton}>
              Save Policy
            </button>
          ) : (
            <button type="button" className={outlineButton}>
              Export
            </button>
          )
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
        {activeTab === "Overview" ? <OverviewPanel /> : null}
        {activeTab === "Requests" ? (
          <RequestsPanel onView={setSelected} />
        ) : null}
        {activeTab === "Calendar" ? <CalendarPanel /> : null}
        {activeTab === "Balances" ? <BalancesPanel /> : null}
        {activeTab === "Policies" ? <PoliciesPanel /> : null}
      </div>
    </>
  );
}
