"use client";

import { useMemo, useState } from "react";
import { PayrollStatCard } from "@/components/payroll/PayrollStatCard";
import { PayrollStatusBadge } from "@/components/payroll/PayrollStatusBadge";
import { RestrictionBanner } from "@/components/shared/RestrictionBanner";
import {
  paymentRecords,
  paymentRecordsFooterNote,
  paymentRecordsRestriction,
  paymentRecordsStats,
  type PaymentStatus,
} from "@/data/payroll";

function displayValue(value: string | null) {
  return value ?? "—";
}

const fieldClass =
  "h-9 w-full rounded-[4px] border border-card-border bg-white px-3 text-[13px] text-[#1a1a1a] outline-none focus:border-accent";

export function PaymentsPanel() {
  const [search, setSearch] = useState("");
  const [period, setPeriod] = useState("All");
  const [status, setStatus] = useState("All");
  const [method, setMethod] = useState("All");

  const periods = useMemo(
    () => ["All", ...Array.from(new Set(paymentRecords.map((row) => row.period)))],
    [],
  );

  const methods = useMemo(() => {
    const values = paymentRecords
      .map((row) => row.method)
      .filter((value): value is string => Boolean(value));
    return ["All", ...Array.from(new Set(values))];
  }, []);

  const statuses: Array<"All" | PaymentStatus> = [
    "All",
    "Pending",
    "Processing",
    "Paid",
    "Failed",
    "Partially paid",
  ];

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return paymentRecords.filter((row) => {
      const matchesSearch =
        !q ||
        row.employee.toLowerCase().includes(q) ||
        row.period.toLowerCase().includes(q) ||
        (row.reference?.toLowerCase().includes(q) ?? false);
      const matchesPeriod = period === "All" || row.period === period;
      const matchesStatus = status === "All" || row.status === status;
      const matchesMethod =
        method === "All" ||
        row.method === method ||
        (method === "—" && row.method === null);
      return matchesSearch && matchesPeriod && matchesStatus && matchesMethod;
    });
  }, [search, period, status, method]);

  return (
    <>
      <RestrictionBanner>{paymentRecordsRestriction}</RestrictionBanner>

      <div className="mt-2.5 grid grid-cols-2 gap-2.5 md:grid-cols-3 xl:grid-cols-5">
        {paymentRecordsStats.map((stat) => (
          <PayrollStatCard key={stat.label} label={stat.label} value={stat.value} />
        ))}
      </div>

      <div className="mt-2.5 rounded-[4px] border border-card-border bg-card px-4 py-3.5">
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-4">
          <label className="block">
            <span className="mb-1.5 block text-[10.5px] font-semibold uppercase tracking-[0.08em] text-muted">
              Search
            </span>
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search"
              className={`${fieldClass} placeholder:text-muted-light`}
            />
          </label>

          <label className="block">
            <span className="mb-1.5 block text-[10.5px] font-semibold uppercase tracking-[0.08em] text-muted">
              Payroll Period
            </span>
            <select
              value={period}
              onChange={(e) => setPeriod(e.target.value)}
              className={fieldClass}
            >
              {periods.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </label>

          <label className="block">
            <span className="mb-1.5 block text-[10.5px] font-semibold uppercase tracking-[0.08em] text-muted">
              Status
            </span>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className={fieldClass}
            >
              {statuses.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </label>

          <label className="block">
            <span className="mb-1.5 block text-[10.5px] font-semibold uppercase tracking-[0.08em] text-muted">
              Payment Method
            </span>
            <select
              value={method}
              onChange={(e) => setMethod(e.target.value)}
              className={fieldClass}
            >
              {methods.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </label>
        </div>
      </div>

      <section className="mt-2.5 overflow-hidden rounded-[4px] border border-card-border bg-card">
        <div className="border-b border-card-border px-5 py-3.5">
          <h2 className="text-[12px] font-bold uppercase tracking-[0.06em] text-[#1a1a1a]">
            Payments
          </h2>
        </div>
        <div className="overflow-x-auto px-5 pb-4">
          <table className="w-full min-w-[980px] border-collapse text-left">
            <thead>
              <tr className="border-b border-card-border">
                {[
                  "Employee",
                  "Period",
                  "Amount Payable",
                  "Amount Paid",
                  "Payment Date",
                  "Method",
                  "Reference ID",
                  "Status",
                ].map((col) => (
                  <th
                    key={col}
                    className="py-3 pr-4 text-[10.5px] font-semibold uppercase tracking-[0.08em] text-muted last:pr-0"
                  >
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((row, index) => (
                <tr
                  key={`${row.employee}-${row.period}-${row.status}-${index}`}
                  className="border-b border-card-border/80 last:border-b-0"
                >
                  <td className="py-3.5 pr-4 text-[13px] font-semibold text-[#1a1a1a]">
                    {row.employee}
                  </td>
                  <td className="py-3.5 pr-4 text-[13px] text-[#1a1a1a]">{row.period}</td>
                  <td className="py-3.5 pr-4 text-[13px] text-[#1a1a1a]">{row.payable}</td>
                  <td className="py-3.5 pr-4 text-[13px] text-[#1a1a1a]">{row.paid}</td>
                  <td className="py-3.5 pr-4 text-[13px] text-[#1a1a1a]">
                    {displayValue(row.paymentDate)}
                  </td>
                  <td className="py-3.5 pr-4 text-[13px] text-[#1a1a1a]">
                    {displayValue(row.method)}
                  </td>
                  <td className="py-3.5 pr-4 text-[13px] text-[#1a1a1a]">
                    {displayValue(row.reference)}
                  </td>
                  <td className="py-3.5">
                    <PayrollStatusBadge status={row.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <p className="mt-3 text-[12px] text-muted-light">{paymentRecordsFooterNote}</p>
    </>
  );
}
