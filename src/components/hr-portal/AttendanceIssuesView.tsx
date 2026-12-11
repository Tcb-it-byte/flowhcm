"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { PillBadge, type PillTone } from "@/components/hr-portal/PillBadge";
import { TopBar } from "@/components/hr-portal/TopBar";
import {
  hrAttendanceIssueFilters,
  hrAttendanceIssues,
} from "@/data/hr-attendance";

const rowBtn =
  "inline-flex h-7 items-center rounded-[4px] border border-card-border bg-white px-2.5 text-[11.5px] font-semibold text-[#1a1a1a] hover:bg-[#fafaf7]";

function fallbackTone(value: string): PillTone {
  if (value === "Closed") return "success";
  if (value === "Active") return "warning";
  return "neutral";
}

function statusTone(value: string): PillTone {
  if (value === "Resolved") return "success";
  return "warning";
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

export function AttendanceIssuesView() {
  const [status, setStatus] = useState("Open");
  const [category, setCategory] = useState("All");
  const [date, setDate] = useState("Any");
  const [fallback, setFallback] = useState("All");

  const filtered = useMemo(() => {
    return hrAttendanceIssues.filter((row) => {
      // Figma default "Open" shows the full sample list; specific statuses still filter.
      const matchesStatus =
        status === "All" ||
        status === "Open" ||
        row.status === status;
      const matchesCategory =
        category === "All" || row.category === category;
      const matchesFallback =
        fallback === "All" || row.fallback === fallback;
      void date;
      return matchesStatus && matchesCategory && matchesFallback;
    });
  }, [status, category, date, fallback]);

  return (
    <>
      <TopBar />

      <header className="mb-4 flex flex-wrap items-start justify-between gap-3">
        <h1 className="text-[24px] font-bold uppercase leading-tight tracking-[0.01em] text-[#1f1f1f]">
          Attendance Issues
        </h1>
        <button
          type="button"
          className="inline-flex h-9 items-center rounded-[4px] border border-card-border bg-card px-3.5 text-[12.5px] font-semibold text-[#1a1a1a] transition-colors hover:bg-white"
        >
          Export
        </button>
      </header>

      <section className="rounded-[4px] border border-card-border bg-card p-4">
        <h2 className="text-[13px] font-semibold text-[#1a1a1a]">Filters</h2>
        <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
          <FilterField
            label="Status"
            value={status}
            onChange={setStatus}
            options={hrAttendanceIssueFilters.statuses}
          />
          <FilterField
            label="Category"
            value={category}
            onChange={setCategory}
            options={hrAttendanceIssueFilters.categories}
          />
          <FilterField
            label="Date"
            value={date}
            onChange={setDate}
            options={hrAttendanceIssueFilters.dates}
          />
          <FilterField
            label="Fallback status"
            value={fallback}
            onChange={setFallback}
            options={hrAttendanceIssueFilters.fallback}
          />
        </div>
      </section>

      <section className="mt-2.5 overflow-hidden rounded-[4px] border border-card-border bg-card">
        <div className="border-b border-card-border px-4 py-3">
          <h2 className="text-[13px] font-semibold text-[#1a1a1a]">
            Employee issue reports
          </h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[1080px] border-collapse text-left">
            <thead>
              <tr className="border-b border-card-border">
                {[
                  "Report",
                  "Employee",
                  "Category",
                  "Affected date",
                  "Missing event",
                  "Reported",
                  "Fallback",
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
                  <td className="px-4 py-3.5 text-[13px] font-semibold text-[#1a1a1a]">
                    {row.id}
                  </td>
                  <td className="px-4 py-3.5 text-[13px] text-[#1a1a1a]">
                    {row.employee}
                  </td>
                  <td className="px-4 py-3.5 text-[13px] text-[#1a1a1a]">
                    {row.category}
                  </td>
                  <td className="px-4 py-3.5 text-[13px] text-[#1a1a1a]">
                    {row.affectedDate}
                  </td>
                  <td className="px-4 py-3.5 text-[13px] text-[#1a1a1a]">
                    {row.missingEvent}
                  </td>
                  <td className="px-4 py-3.5 text-[13px] text-[#1a1a1a]">
                    {row.reported}
                  </td>
                  <td className="px-4 py-3.5">
                    <PillBadge
                      label={row.fallback}
                      tone={fallbackTone(row.fallback)}
                    />
                  </td>
                  <td className="px-4 py-3.5">
                    <PillBadge
                      label={row.status}
                      tone={statusTone(row.status)}
                    />
                  </td>
                  <td className="px-4 py-3.5">
                    <Link
                      href={`/hr/attendance/issues/${row.id}`}
                      className={rowBtn}
                    >
                      Open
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
