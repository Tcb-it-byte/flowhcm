"use client";

import { useState, type ReactNode } from "react";
import { PageHeader } from "@/components/super-admin/PageHeader";
import {
  auditActivities,
  auditEventDetails,
  auditFilterFields,
} from "@/data/audit";

const fieldClass =
  "h-9 w-full rounded-[4px] border border-card-border bg-white px-3 text-[13px] text-[#1a1a1a] outline-none focus:border-accent";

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

export function AuditLogsView() {
  const [filters, setFilters] = useState(() =>
    Object.fromEntries(auditFilterFields.map((field) => [field, "All"])) as Record<
      (typeof auditFilterFields)[number],
      string
    >,
  );
  return (
    <>
      <PageHeader
        title="Audit Logs"
        subtitle="Append-only. Passwords, tokens and payment credentials never appear."
        actions={
          <button
            type="button"
            className="inline-flex h-9 items-center rounded-[4px] border border-card-border bg-card px-3.5 text-[12.5px] font-semibold text-[#1a1a1a] transition-colors hover:bg-white"
          >
            Export
          </button>
        }
      />

      <div className="rounded-[4px] border border-card-border bg-card px-4 py-3.5">
        <div className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-6">
          {auditFilterFields.map((field) => (
            <label key={field} className="block">
              <span className="mb-1.5 block text-[10.5px] font-semibold uppercase tracking-[0.08em] text-muted">
                {field}
              </span>
              <select
                value={filters[field]}
                onChange={(e) =>
                  setFilters((prev) => ({ ...prev, [field]: e.target.value }))
                }
                className={fieldClass}
              >
                <option value="All">All</option>
              </select>
            </label>
          ))}
        </div>
      </div>

      <div className="mt-2.5 grid grid-cols-1 gap-3 pb-2 lg:grid-cols-[minmax(0,1.55fr)_minmax(280px,1fr)]">
        <section className="rounded-[4px] border border-card-border bg-card px-5 py-4">
          <h2 className="text-[12px] font-bold uppercase tracking-[0.06em] text-[#1a1a1a]">
            Activity
          </h2>
          <div className="mt-3 overflow-x-auto">
            <table className="w-full min-w-[480px] border-collapse text-left">
              <thead>
                <tr className="border-b border-card-border">
                  {["Date", "User", "Activity", "Module"].map((col) => (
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
                {auditActivities.map((row) => (
                  <tr
                    key={row.id}
                    className="border-b border-card-border/80 last:border-b-0"
                  >
                    <td className="py-3.5 pr-4 text-[13px] text-[#1a1a1a]">
                      {row.date}
                    </td>
                    <td className="py-3.5 pr-4 text-[13px] font-semibold text-[#1a1a1a]">
                      {row.user}
                    </td>
                    <td className="py-3.5 pr-4 text-[13px] text-[#1a1a1a]">
                      {row.activity}
                    </td>
                    <td className="py-3.5 text-[13px] text-[#1a1a1a]">
                      {row.module}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-[12px] text-muted-light">Sample data.</p>
        </section>

        <section className="rounded-[4px] border border-card-border bg-card px-5 py-4">
          <h2 className="text-[12px] font-bold uppercase tracking-[0.06em] text-[#1a1a1a]">
            Event Details
          </h2>
          <dl className="mt-1">
            <DetailRow label="Event ID" value={auditEventDetails.eventId} />
            <DetailRow
              label="User / role"
              value={auditEventDetails.userRole}
            />
            <DetailRow label="Module" value={auditEventDetails.module} />
            <DetailRow
              label="Affected record"
              value={auditEventDetails.affectedRecord}
            />
            <DetailRow
              label="IP address"
              value={auditEventDetails.ipAddress}
            />
            <DetailRow
              label="Before → after"
              value={auditEventDetails.beforeAfter}
            />
            <DetailRow label="Reason" value={auditEventDetails.reason} />
            <DetailRow
              label="Result"
              value={
                <span className="inline-flex items-center rounded-full bg-[#e8f5e9] px-2.5 py-0.5 text-[11px] font-semibold text-[#2e7d32]">
                  {auditEventDetails.result}
                </span>
              }
              last
            />
          </dl>
        </section>
      </div>
    </>
  );
}
