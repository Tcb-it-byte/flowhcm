"use client";

import { useMemo, useState } from "react";
import { RestrictionBanner } from "@/components/shared/RestrictionBanner";
import {
  generatedPayslips,
  payslipGenerationHistory,
  salaryRestrictionNote,
} from "@/data/salary";

const fieldClass =
  "h-9 w-full rounded-[4px] border border-card-border bg-white px-3 text-[13px] text-[#1a1a1a] outline-none focus:border-accent";

export function PayslipsPanel() {
  const [search, setSearch] = useState("");
  const [period, setPeriod] = useState("December 2026");

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return generatedPayslips.filter((row) => {
      return !q || row.employee.toLowerCase().includes(q);
    });
  }, [search]);

  return (
    <>
      <RestrictionBanner>{salaryRestrictionNote}</RestrictionBanner>

      <section className="mt-2.5 rounded-[4px] border border-card-border bg-card px-5 py-4">
        <h2 className="text-[12px] font-bold uppercase tracking-[0.06em] text-[#1a1a1a]">
          Generated Payslips
        </h2>

        <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:max-w-xl">
          <label className="block">
            <span className="mb-1.5 block text-[10.5px] font-semibold uppercase tracking-[0.08em] text-muted">
              Employee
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
              Period
            </span>
            <select
              value={period}
              onChange={(e) => setPeriod(e.target.value)}
              className={fieldClass}
            >
              <option value="December 2026">December 2026</option>
            </select>
          </label>
        </div>

        <div className="mt-3 overflow-x-auto">
          <table className="w-full min-w-[720px] border-collapse text-left">
            <thead>
              <tr className="border-b border-card-border">
                {[
                  "Employee",
                  "Period",
                  "Net Pay",
                  "Generated",
                  "Status",
                  "Actions",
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
              {filtered.map((row) => (
                <tr
                  key={`${row.employee}-${row.period}`}
                  className="border-b border-card-border/80 last:border-b-0"
                >
                  <td className="py-3.5 pr-4 text-[13px] font-semibold text-[#1a1a1a]">
                    {row.employee}
                  </td>
                  <td className="py-3.5 pr-4 text-[13px] text-[#1a1a1a]">
                    {row.period}
                  </td>
                  <td className="py-3.5 pr-4 text-[13px] text-[#1a1a1a]">
                    {row.netPay}
                  </td>
                  <td className="py-3.5 pr-4 text-[13px] text-[#1a1a1a]">
                    {row.generated}
                  </td>
                  <td className="py-3.5 pr-4">
                    <span className="inline-flex items-center rounded-full bg-[#e8f5e9] px-2.5 py-0.5 text-[11px] font-semibold text-[#2e7d32]">
                      {row.status}
                    </span>
                  </td>
                  <td className="py-3.5">
                    <div className="flex items-center gap-1 text-[12.5px] font-semibold text-accent">
                      <button type="button" className="hover:text-accent-hover">
                        View
                      </button>
                      <span className="text-muted-light">·</span>
                      <button type="button" className="hover:text-accent-hover">
                        Download
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-[12px] text-muted-light">
          Amounts match the payroll examples.
        </p>
      </section>

      <section className="mt-2.5 rounded-[4px] border border-card-border bg-card px-5 py-4">
        <h2 className="text-[12px] font-bold uppercase tracking-[0.06em] text-[#1a1a1a]">
          Generation History
        </h2>
        <div className="mt-3 overflow-x-auto">
          <table className="w-full min-w-[480px] border-collapse text-left">
            <thead>
              <tr className="border-b border-card-border">
                {["Run", "Generated By", "Date", "Payslips"].map((col) => (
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
              {payslipGenerationHistory.map((row) => (
                <tr
                  key={row.run}
                  className="border-b border-card-border/80 last:border-b-0"
                >
                  <td className="py-3.5 pr-4 text-[13px] font-semibold text-[#1a1a1a]">
                    {row.run}
                  </td>
                  <td className="py-3.5 pr-4 text-[13px] text-[#1a1a1a]">
                    {row.generatedBy}
                  </td>
                  <td className="py-3.5 pr-4 text-[13px] text-[#1a1a1a]">
                    {row.date}
                  </td>
                  <td className="py-3.5 text-[13px] text-[#1a1a1a]">
                    {row.payslips}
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