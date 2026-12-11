"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { PillBadge, type PillTone } from "@/components/hr-portal/PillBadge";
import { TopBar } from "@/components/hr-portal/TopBar";
import {
  hrDailyAttendanceFilters,
  hrDailyAttendanceHeading,
  hrDailyAttendanceRows,
  type HrDailyAttendanceStatus,
} from "@/data/hr-attendance";

const rowBtn =
  "inline-flex h-7 items-center rounded-[4px] border border-card-border bg-white px-2.5 text-[11.5px] font-semibold text-[#1a1a1a] hover:bg-[#fafaf7]";

function statusTone(status: HrDailyAttendanceStatus): PillTone {
  if (status === "Complete") return "success";
  if (status === "Incomplete" || status === "Late") return "warning";
  return "neutral";
}

function FilterField({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: readonly string[];
}) {
  return (
    <label className="block min-w-0">
      <span className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.07em] text-muted">
        {label}
      </span>
      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="h-9 w-full rounded-[4px] border border-card-border bg-white px-2.5 text-[12.5px] text-[#1a1a1a] outline-none focus:border-accent"
      >
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </label>
  );
}

export function DailyAttendanceView() {
  const [date, setDate] = useState<string>(hrDailyAttendanceFilters.date);
  const [employee, setEmployee] = useState("All");
  const [department, setDepartment] = useState("All");
  const [status, setStatus] = useState("All");
  const [source, setSource] = useState("GHL / Manual");
  const [fallback, setFallback] = useState("Any");
  const [incomplete, setIncomplete] = useState("Any");

  const filtered = useMemo(() => {
    return hrDailyAttendanceRows.filter((row) => {
      const matchesEmployee = employee === "All" || row.name === employee;
      const matchesStatus = status === "All" || row.status === status;
      const matchesSource =
        source === "GHL / Manual" || row.source === source;
      void date;
      void department;
      void fallback;
      void incomplete;
      return matchesEmployee && matchesStatus && matchesSource;
    });
  }, [date, employee, department, status, source, fallback, incomplete]);

  return (
    <>
      <TopBar />

      <header className="mb-4 flex flex-wrap items-start justify-between gap-3">
        <h1 className="text-[24px] font-bold uppercase leading-tight tracking-[0.01em] text-[#1f1f1f]">
          Daily Attendance
        </h1>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            className="inline-flex h-9 items-center rounded-[4px] border border-card-border bg-card px-3.5 text-[12.5px] font-semibold text-[#1a1a1a] transition-colors hover:bg-white"
          >
            Export
          </button>
          <Link
            href="/hr/attendance/issues"
            className="inline-flex h-9 items-center rounded-[4px] bg-accent px-3.5 text-[12.5px] font-semibold text-[#1a1a1a] transition-colors hover:bg-accent-hover"
          >
            Review issues
          </Link>
        </div>
      </header>

      <section className="rounded-[4px] border border-card-border bg-card p-4">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
          <FilterField
            label="Date"
            value={date}
            onChange={setDate}
            options={[hrDailyAttendanceFilters.date]}
          />
          <FilterField
            label="Employee"
            value={employee}
            onChange={setEmployee}
            options={hrDailyAttendanceFilters.employees}
          />
          <FilterField
            label="Department"
            value={department}
            onChange={setDepartment}
            options={hrDailyAttendanceFilters.departments}
          />
          <FilterField
            label="Attendance status"
            value={status}
            onChange={setStatus}
            options={hrDailyAttendanceFilters.statuses}
          />
          <FilterField
            label="Source"
            value={source}
            onChange={setSource}
            options={hrDailyAttendanceFilters.sources}
          />
          <FilterField
            label="Temporary fallback"
            value={fallback}
            onChange={setFallback}
            options={hrDailyAttendanceFilters.fallback}
          />
          <FilterField
            label="Incomplete sessions"
            value={incomplete}
            onChange={setIncomplete}
            options={hrDailyAttendanceFilters.incomplete}
          />
        </div>
      </section>

      <section className="mt-2.5 overflow-hidden rounded-[4px] border border-card-border bg-card">
        <div className="border-b border-card-border px-4 py-3">
          <h2 className="text-[13px] font-semibold text-[#1a1a1a]">
            {hrDailyAttendanceHeading}
          </h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[980px] border-collapse text-left">
            <thead>
              <tr className="border-b border-card-border">
                {[
                  "Employee",
                  "Start",
                  "End",
                  "Breaks",
                  "Net hours",
                  "Source",
                  "Status",
                  "",
                ].map((col, index) => (
                  <th
                    key={`${col}-${index}`}
                    className="px-4 py-3 text-[10.5px] font-semibold uppercase tracking-[0.08em] text-muted"
                  >
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((row) => (
                <tr
                  key={row.id}
                  className="border-b border-card-border/80 last:border-b-0"
                >
                  <td className="px-4 py-3.5">
                    <div className="flex items-center gap-2.5">
                      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-sidebar text-[10.5px] font-bold text-accent">
                        {row.initials}
                      </span>
                      <div>
                        <p className="text-[13px] font-semibold text-[#1a1a1a]">
                          {row.name}
                        </p>
                        <p className="text-[11.5px] text-muted">{row.id}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3.5 text-[13px] text-[#1a1a1a]">
                    {row.start}
                  </td>
                  <td className="px-4 py-3.5 text-[13px] text-[#1a1a1a]">
                    {row.end}
                  </td>
                  <td className="px-4 py-3.5 text-[13px] text-[#1a1a1a]">
                    {row.breaks}
                  </td>
                  <td className="px-4 py-3.5 text-[13px] text-[#1a1a1a]">
                    {row.netHours}
                  </td>
                  <td className="px-4 py-3.5 text-[13px] text-[#1a1a1a]">
                    {row.source}
                  </td>
                  <td className="px-4 py-3.5">
                    <PillBadge
                      label={row.status}
                      tone={statusTone(row.status)}
                    />
                  </td>
                  <td className="px-4 py-3.5">
                    <Link
                      href={`/hr/attendance/detail/${row.id}`}
                      className={rowBtn}
                    >
                      View
                    </Link>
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
