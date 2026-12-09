"use client";

import { useMemo, useRef, useState, type ReactNode } from "react";
import { AttendanceStatCard } from "@/components/attendance/AttendanceStatCard";
import { AttendanceStatusBadge } from "@/components/attendance/AttendanceStatusBadge";
import { PunctualityIdlePanel } from "@/components/attendance/PunctualityIdlePanel";
import { PageHeader } from "@/components/super-admin/PageHeader";
import {
  attendanceDepartments,
  attendanceDetailDate,
  attendanceDetailFullDate,
  attendanceExceptionTypes,
  attendanceExceptionTypesNote,
  attendanceExceptions,
  attendanceMonthLabel,
  attendanceMonthlyRows,
  attendanceRecords,
  attendanceStatItems,
  attendanceStatuses,
  presentPerDay,
  type AttendanceExceptionStatus,
  type AttendanceRecord,
} from "@/data/attendance";

const tabs = [
  "Overview",
  "Daily",
  "Monthly",
  "Exceptions",
  "Punctuality & Idle",
  "Policies",
] as const;

type Tab = (typeof tabs)[number];

const fieldClass =
  "h-9 w-full rounded-[4px] border border-card-border bg-white px-3 text-[13px] text-[#1a1a1a] outline-none focus:border-accent";

const labelClass =
  "mb-1.5 block text-[10.5px] font-semibold uppercase tracking-[0.08em] text-muted";

const outlineButton =
  "inline-flex h-9 items-center rounded-[4px] border border-card-border bg-card px-3.5 text-[12.5px] font-semibold text-[#1a1a1a] transition-colors hover:bg-white";

const goldButton =
  "inline-flex h-9 items-center rounded-[4px] bg-accent px-3.5 text-[12px] font-bold uppercase tracking-[0.05em] text-[#1a1a1a] transition-colors hover:bg-accent-hover";

function displayValue(value: string | null) {
  return value ?? "—";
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

function ExceptionStatusBadge({ status }: { status: AttendanceExceptionStatus }) {
  const styles: Record<AttendanceExceptionStatus, string> = {
    Open: "bg-[#f3ecd0] text-[#7a6b1a]",
    Pending: "bg-[#f3ecd0] text-[#7a6b1a]",
    Resolved: "bg-[#e8f5e9] text-[#2e7d32]",
  };

  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${styles[status]}`}
    >
      {status}
    </span>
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
        {attendanceDepartments.map((item) => (
          <option key={item} value={item}>
            {item}
          </option>
        ))}
      </select>
    </label>
  );
}

function OverviewPanel() {
  const [date, setDate] = useState("All");
  const [department, setDepartment] = useState("All");

  return (
    <>
      <div className="rounded-[4px] border border-card-border bg-card px-4 py-3.5">
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          <label className="block">
            <span className={labelClass}>Date</span>
            <select
              value={date}
              onChange={(event) => setDate(event.target.value)}
              className={fieldClass}
            >
              <option value="All">All</option>
            </select>
          </label>
          <DepartmentSelect value={department} onChange={setDepartment} />
        </div>
      </div>

      <div className="mt-2.5 grid grid-cols-2 gap-2.5 lg:grid-cols-4">
        {attendanceStatItems.map((item) => (
          <AttendanceStatCard
            key={item.label}
            label={item.label}
            value={item.value}
          />
        ))}
      </div>

      <section className="mt-2.5 rounded-[4px] border border-card-border bg-card px-5 py-4">
        <h2 className="text-[12px] font-bold uppercase tracking-[0.06em] text-[#1a1a1a]">
          Present per Day
        </h2>
        <div className="mt-5 flex items-end justify-between gap-3 px-1 sm:px-6">
          {presentPerDay.map((item) => (
            <div
              key={item.day}
              className="flex min-w-0 flex-1 flex-col items-center gap-2"
            >
              <div
                className="w-full max-w-12 rounded-[4px] bg-accent"
                style={{ height: item.height }}
              />
              <span className="text-[11px] font-semibold uppercase tracking-[0.06em] text-muted">
                {item.day}
              </span>
            </div>
          ))}
        </div>
        <p className="mt-4 text-[12px] text-muted-light">Sample data.</p>
      </section>
    </>
  );
}

function DailyPanel({
  onOpen,
}: {
  onOpen: (record: AttendanceRecord) => void;
}) {
  const [search, setSearch] = useState("");
  const [department, setDepartment] = useState("All");
  const [status, setStatus] = useState("All");
  const [date, setDate] = useState("All");

  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase();
    return attendanceRecords.filter((row) => {
      const matchesSearch = !query || row.employee.toLowerCase().includes(query);
      const matchesDepartment =
        department === "All" || row.department === department;
      const matchesStatus = status === "All" || row.status === status;
      return matchesSearch && matchesDepartment && matchesStatus;
    });
  }, [search, department, status]);

  return (
    <>
      <div className="grid grid-cols-2 gap-2.5 lg:grid-cols-4">
        {attendanceStatItems.map((item) => (
          <AttendanceStatCard
            key={item.label}
            label={item.label}
            value={item.value}
          />
        ))}
      </div>

      <div className="mt-2.5 rounded-[4px] border border-card-border bg-card px-4 py-3.5">
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-4">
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
          <label className="block">
            <span className={labelClass}>Status</span>
            <select
              value={status}
              onChange={(event) => setStatus(event.target.value)}
              className={fieldClass}
            >
              <option value="All">All</option>
              {attendanceStatuses.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </label>
          <label className="block">
            <span className={labelClass}>Date</span>
            <select
              value={date}
              onChange={(event) => setDate(event.target.value)}
              className={fieldClass}
            >
              <option value="All">All</option>
            </select>
          </label>
        </div>
      </div>

      <div className="mt-2.5 grid grid-cols-1 gap-3 xl:grid-cols-[minmax(0,1.7fr)_minmax(260px,1fr)]">
        <section className="rounded-[4px] border border-card-border bg-card px-5 py-4">
          <h2 className="text-[12px] font-bold uppercase tracking-[0.06em] text-[#1a1a1a]">
            Daily Attendance
          </h2>
          <div className="mt-3 overflow-x-auto">
            <table className="w-full min-w-[520px] border-collapse text-left">
              <thead>
                <tr className="border-b border-card-border">
                  {["Employee", "Check-in", "Break", "Check-out", "Status"].map(
                    (col) => (
                      <th
                        key={col}
                        className="px-0 py-2.5 pr-4 text-[10.5px] font-semibold uppercase tracking-[0.08em] text-muted first:pl-0"
                      >
                        {col}
                      </th>
                    ),
                  )}
                </tr>
              </thead>
              <tbody>
                {filtered.map((row) => (
                  <tr
                    key={row.employee}
                    onClick={() => onOpen(row)}
                    onKeyDown={(event) => {
                      if (event.key === "Enter" || event.key === " ") {
                        event.preventDefault();
                        onOpen(row);
                      }
                    }}
                    tabIndex={0}
                    className="cursor-pointer border-b border-card-border/80 last:border-b-0 hover:bg-black/[0.02]"
                  >
                    <td className="py-3.5 pr-4 text-[13px] font-semibold text-[#1a1a1a]">
                      {row.employee}
                    </td>
                    <td className="py-3.5 pr-4 text-[13px] text-[#1a1a1a]">
                      {displayValue(row.checkIn)}
                    </td>
                    <td className="py-3.5 pr-4 text-[13px] text-[#1a1a1a]">
                      {displayValue(row.breakDuration)}
                    </td>
                    <td className="py-3.5 pr-4 text-[13px] text-[#1a1a1a]">
                      {displayValue(row.checkOut)}
                    </td>
                    <td className="py-3.5">
                      <AttendanceStatusBadge status={row.status} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-[12px] text-muted-light">
            Sample data. Click a row for details: locations, breaks, net hours,
            HR adjustments.
          </p>
        </section>

        <section className="rounded-[4px] border border-card-border bg-card px-5 py-4">
          <h2 className="text-[12px] font-bold uppercase tracking-[0.06em] text-[#1a1a1a]">
            Exceptions
          </h2>
          <ul className="mt-1">
            {attendanceExceptionTypes.map((item, index) => {
              const last = index === attendanceExceptionTypes.length - 1;
              return (
                <li
                  key={item}
                  className={`flex items-center justify-between gap-3 py-[11px] ${
                    last ? "" : "border-b border-card-border"
                  }`}
                >
                  <span className="text-[13px] font-medium text-[#1a1a1a]">
                    {item}
                  </span>
                  <button
                    type="button"
                    className="text-[12.5px] font-semibold text-accent transition-colors hover:text-accent-hover"
                  >
                    Review
                  </button>
                </li>
              );
            })}
          </ul>
          <p className="mt-3 text-[12px] text-muted-light">
            Overrides need a reason. Original events are preserved.
          </p>
        </section>
      </div>
    </>
  );
}

function MonthlyPanel() {
  const [month, setMonth] = useState(attendanceMonthLabel);
  const [department, setDepartment] = useState("All");
  const [search, setSearch] = useState("");

  const rows = useMemo(() => {
    const query = search.trim().toLowerCase();
    return attendanceMonthlyRows.filter((row) => {
      const matchesSearch = !query || row.employee.toLowerCase().includes(query);
      const matchesDepartment =
        department === "All" || row.department === department;
      return matchesSearch && matchesDepartment;
    });
  }, [search, department]);

  return (
    <>
      <div className="rounded-[4px] border border-card-border bg-card px-4 py-3.5">
        <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
          <label className="block">
            <span className={labelClass}>Month</span>
            <select
              value={month}
              onChange={(event) => setMonth(event.target.value)}
              className={fieldClass}
            >
              <option value={attendanceMonthLabel}>{attendanceMonthLabel}</option>
            </select>
          </label>
          <DepartmentSelect value={department} onChange={setDepartment} />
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
        </div>
      </div>

      <section className="mt-2.5 rounded-[4px] border border-card-border bg-card px-5 py-4">
        <h2 className="text-[12px] font-bold uppercase tracking-[0.06em] text-[#1a1a1a]">
          {attendanceMonthLabel}
        </h2>
        <div className="mt-3 overflow-x-auto">
          <table className="w-full min-w-[640px] border-collapse text-left">
            <thead>
              <tr className="border-b border-card-border">
                {[
                  "Employee",
                  "Present",
                  "Absent",
                  "Leave",
                  "Late",
                  "Avg Net Hours",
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
                    {row.present}
                  </td>
                  <td className="py-3.5 pr-4 text-[13px] text-[#1a1a1a]">
                    {row.absent}
                  </td>
                  <td className="py-3.5 pr-4 text-[13px] text-[#1a1a1a]">
                    {row.leave}
                  </td>
                  <td className="py-3.5 pr-4 text-[13px] text-[#1a1a1a]">
                    {row.late}
                  </td>
                  <td className="py-3.5 text-[13px] text-[#1a1a1a]">
                    {row.avgNetHours}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-[12px] text-muted-light">
          Past months are not recalculated when schedules change.
        </p>
      </section>
    </>
  );
}

function ExceptionsPanel() {
  const reasonRef = useRef<HTMLInputElement>(null);

  return (
    <div className="space-y-2.5">
      <section className="rounded-[4px] border border-card-border bg-card px-5 py-4">
        <h2 className="text-[12px] font-bold uppercase tracking-[0.06em] text-[#1a1a1a]">
          Exceptions
        </h2>
        <div className="mt-3 overflow-x-auto">
          <table className="w-full min-w-[640px] border-collapse text-left">
            <thead>
              <tr className="border-b border-card-border">
                {["Type", "Employee", "Date", "Status", "Action"].map((col) => (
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
              {attendanceExceptions.map((row) => (
                <tr
                  key={`${row.type}-${row.employee}-${row.date}`}
                  className="border-b border-card-border/80 last:border-b-0"
                >
                  <td className="py-3.5 pr-4 text-[13px] font-semibold text-[#1a1a1a]">
                    {row.type}
                  </td>
                  <td className="py-3.5 pr-4 text-[13px] text-[#1a1a1a]">
                    {row.employee}
                  </td>
                  <td className="py-3.5 pr-4 text-[13px] text-[#1a1a1a]">
                    {row.date}
                  </td>
                  <td className="py-3.5 pr-4">
                    <ExceptionStatusBadge status={row.status} />
                  </td>
                  <td className="py-3.5">
                    <div className="flex items-center gap-1 text-[12.5px] font-semibold text-accent">
                      {row.action.split(" · ").map((part, index) => (
                        <span key={part} className="flex items-center gap-1">
                          {index > 0 ? (
                            <span className="text-muted-light">·</span>
                          ) : null}
                          <button
                            type="button"
                            onClick={() => reasonRef.current?.focus()}
                            className="hover:text-accent-hover"
                          >
                            {part}
                          </button>
                        </span>
                      ))}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-[12px] text-muted-light">
          {attendanceExceptionTypesNote}
        </p>
      </section>

      <section className="rounded-[4px] border border-card-border bg-card px-5 py-4">
        <h2 className="text-[12px] font-bold uppercase tracking-[0.06em] text-[#1a1a1a]">
          Override
        </h2>
        <label className="mt-3 block">
          <span className={labelClass}>Reason (Required)</span>
          <input ref={reasonRef} type="text" className={fieldClass} />
        </label>
        <button type="button" className={`${goldButton} mt-3`}>
          Save Override
        </button>
      </section>
    </div>
  );
}

function PoliciesPanel() {
  return (
    <div className="space-y-2.5">
      <div className="grid grid-cols-1 gap-2.5 xl:grid-cols-2">
        <section className="rounded-[4px] border border-card-border bg-card px-5 py-4">
          <h2 className="text-[12px] font-bold uppercase tracking-[0.06em] text-[#1a1a1a]">
            Schedule
          </h2>
          <div className="mt-4 space-y-3.5">
            <label className="block">
              <span className={labelClass}>Company Timezone</span>
              <select className={fieldClass} defaultValue="America/Chicago">
                <option value="America/Chicago">America/Chicago</option>
              </select>
            </label>
            <label className="block">
              <span className={labelClass}>Standard Working Days</span>
              <select className={fieldClass} defaultValue="Mon–Fri">
                <option value="Mon–Fri">Mon–Fri</option>
              </select>
            </label>
            <label className="block">
              <span className={labelClass}>Working Hours</span>
              <input
                type="text"
                defaultValue="09:00 - 17:00"
                className={fieldClass}
              />
            </label>
            <label className="block">
              <span className={labelClass}>Grace Period (Min)</span>
              <input type="text" placeholder="[min]" className={fieldClass} />
            </label>
            <label className="block">
              <span className={labelClass}>Break Rules</span>
              <input type="text" placeholder="[rules]" className={fieldClass} />
            </label>
            <label className="block">
              <span className={labelClass}>Late Arrival Rules</span>
              <input type="text" placeholder="[rules]" className={fieldClass} />
            </label>
          </div>
          <p className="mt-3 text-[12px] text-muted-light">
            Employee-specific schedules are supported.
          </p>
        </section>

        <section className="rounded-[4px] border border-card-border bg-card px-5 py-4">
          <h2 className="text-[12px] font-bold uppercase tracking-[0.06em] text-[#1a1a1a]">
            Controls
          </h2>
          <div className="mt-4 space-y-3">
            <label className="flex items-center gap-2 text-[13px] text-[#1a1a1a]">
              <input
                type="checkbox"
                defaultChecked
                className="h-4 w-4 accent-[var(--accent)]"
              />
              Overtime eligibility
            </label>
            <label className="flex items-center gap-2 text-[13px] text-[#1a1a1a]">
              <input
                type="checkbox"
                defaultChecked
                className="h-4 w-4 accent-[var(--accent)]"
              />
              GPS required
            </label>
            <label className="block">
              <span className={labelClass}>Allowed Attendance Locations</span>
              <input
                type="text"
                placeholder="[add location]"
                className={fieldClass}
              />
            </label>
            <label className="block">
              <span className={labelClass}>Attendance Correction Permissions</span>
              <select className={fieldClass} defaultValue="HR, Super Admin">
                <option value="HR, Super Admin">HR, Super Admin</option>
              </select>
            </label>
          </div>
        </section>
      </div>

      <section className="rounded-[4px] border border-card-border bg-card px-5 py-4">
        <h2 className="text-[12px] font-bold uppercase tracking-[0.06em] text-[#1a1a1a]">
          Deductions and Waivers
        </h2>
        <div className="mt-4 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
          <label className="block">
            <span className={labelClass}>Late Deduction Rule</span>
            <input type="text" placeholder="[rule]" className={fieldClass} />
          </label>
          <label className="block">
            <span className={labelClass}>Who Can Waive</span>
            <select className={fieldClass} defaultValue="HR, Super Admin">
              <option value="HR, Super Admin">HR, Super Admin</option>
            </select>
          </label>
          <label className="block">
            <span className={labelClass}>Waiver Reason Required</span>
            <select className={fieldClass} defaultValue="Yes">
              <option value="Yes">Yes</option>
            </select>
          </label>
          <label className="block">
            <span className={labelClass}>Idle-Time Target</span>
            <input type="text" placeholder="[target]" className={fieldClass} />
          </label>
        </div>
      </section>
    </div>
  );
}

function AttendanceDetail({
  record,
  onBack,
}: {
  record: AttendanceRecord;
  onBack: () => void;
}) {
  return (
    <>
      <PageHeader
        title="Attendance Detail"
        subtitle={
          <span>
            <button
              type="button"
              onClick={onBack}
              className="hover:text-[#1a1a1a]"
            >
              Attendance
            </button>
            {` / ${record.employee} / ${attendanceDetailDate}`}
          </span>
        }
        actions={
          <button type="button" className={outlineButton}>
            Request correction
          </button>
        }
      />

      <div className="grid grid-cols-1 gap-2.5 pb-2 xl:grid-cols-2">
        <section className="rounded-[4px] border border-card-border bg-card px-5 py-4">
          <dl className="mt-0">
            <DetailRow
              label="Employee"
              value={`${record.employee} · EMP-0001`}
            />
            <DetailRow label="Date" value={attendanceDetailFullDate} />
            <DetailRow label="Scheduled shift" value="09:00 – 17:00" />
            <DetailRow label="Total duration" value="[hrs]" />
            <DetailRow label="Net working hours" value="[hrs]" />
            <DetailRow label="Late minutes" value="0" />
            <DetailRow
              label="Status"
              value={<AttendanceStatusBadge status={record.status} />}
              last
            />
          </dl>
        </section>

        <section className="rounded-[4px] border border-card-border bg-card px-5 py-4">
          <h2 className="text-[12px] font-bold uppercase tracking-[0.06em] text-[#1a1a1a]">
            Events
          </h2>
          <dl className="mt-1">
            <DetailRow
              label="Check-in"
              value={`${displayValue(record.checkIn)} · [location]`}
            />
            <DetailRow label="Break" value="12:30 – 13:00" />
            <DetailRow
              label="Check-out"
              value={`${displayValue(record.checkOut)} · [location]`}
              last
            />
          </dl>
        </section>
      </div>

      <section className="mt-2.5 rounded-[4px] border border-card-border bg-card px-5 py-4">
        <h2 className="text-[12px] font-bold uppercase tracking-[0.06em] text-[#1a1a1a]">
          HR Adjustment History
        </h2>
        <div className="mt-3 overflow-x-auto">
          <table className="w-full min-w-[480px] border-collapse text-left">
            <thead>
              <tr className="border-b border-card-border">
                {["Date", "By", "Change", "Reason"].map((col) => (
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
              <tr>
                <td className="py-3.5 pr-4 text-[13px] text-[#1a1a1a]">[date]</td>
                <td className="py-3.5 pr-4 text-[13px] text-[#1a1a1a]">HR</td>
                <td className="py-3.5 pr-4 text-[13px] text-[#1a1a1a]">
                  [change]
                </td>
                <td className="py-3.5 text-[13px] text-[#1a1a1a]">[reason]</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-[12px] text-muted-light">
          Original event data is always kept.
        </p>
      </section>
    </>
  );
}

export function AttendanceManagementView() {
  const [activeTab, setActiveTab] = useState<Tab>("Daily");
  const [detail, setDetail] = useState<AttendanceRecord | null>(null);

  if (detail) {
    return <AttendanceDetail record={detail} onBack={() => setDetail(null)} />;
  }

  const title =
    activeTab === "Punctuality & Idle"
      ? "Punctuality & Idle Time"
      : activeTab === "Exceptions"
        ? "Attendance Exceptions"
        : activeTab === "Policies"
          ? "Attendance Policies"
          : "Attendance Management";

  const subtitle =
    activeTab === "Punctuality & Idle" ? (
      <span>Attendance Management / Team performance</span>
    ) : activeTab === "Overview" ? (
      "Scheduled employees only"
    ) : activeTab === "Monthly" ? (
      "Monthly summary"
    ) : activeTab === "Exceptions" ? (
      "Review and override with a reason"
    ) : activeTab === "Policies" ? (
      "Changes apply from the effective date; past records stay as they were"
    ) : (
      "Scheduled employees only. Leave and days off are never counted as absent."
    );

  return (
    <>
      <PageHeader
        title={title}
        subtitle={subtitle}
        actions={
          activeTab === "Punctuality & Idle" ? (
            <>
              <button type="button" className={outlineButton}>
                Export
              </button>
              <button type="button" className={outlineButton}>
                Policy settings
              </button>
            </>
          ) : activeTab === "Policies" ? (
            <button type="button" className={goldButton}>
              Save Policies
            </button>
          ) : activeTab === "Overview" || activeTab === "Monthly" ? (
            <button type="button" className={outlineButton}>
              Export
            </button>
          ) : activeTab === "Exceptions" ? null : (
            <button type="button" className={outlineButton}>
              Export CSV / Excel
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
        {activeTab === "Daily" ? <DailyPanel onOpen={setDetail} /> : null}
        {activeTab === "Monthly" ? <MonthlyPanel /> : null}
        {activeTab === "Exceptions" ? <ExceptionsPanel /> : null}
        {activeTab === "Punctuality & Idle" ? <PunctualityIdlePanel /> : null}
        {activeTab === "Policies" ? <PoliciesPanel /> : null}
      </div>
    </>
  );
}
