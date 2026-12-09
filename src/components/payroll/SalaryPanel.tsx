"use client";

import { useState } from "react";
import { RestrictionBanner } from "@/components/shared/RestrictionBanner";
import {
  compensationHistory,
  salaryEmployees,
  salaryRestrictionNote,
} from "@/data/salary";

const fieldClass =
  "h-10 w-full rounded-[4px] border border-card-border bg-white px-3 text-[13px] text-[#1a1a1a] outline-none focus:border-accent";

const labelClass =
  "mb-1.5 block text-[10.5px] font-semibold uppercase tracking-[0.08em] text-muted";

export function SalaryPanel() {
  const [employee, setEmployee] = useState<string>("James Wilson");
  const [frequency, setFrequency] = useState("Select");
  const [overtimeEligible, setOvertimeEligible] = useState(false);

  return (
    <>
      <RestrictionBanner>{salaryRestrictionNote}</RestrictionBanner>

      <div className="mt-2.5 grid grid-cols-1 gap-3 lg:grid-cols-2">
        <section className="rounded-[4px] border border-card-border bg-card px-5 py-4">
          <h2 className="text-[12px] font-bold uppercase tracking-[0.06em] text-[#1a1a1a]">
            Salary Configuration
          </h2>

          <div className="mt-4 space-y-3.5">
            <label className="block">
              <span className={labelClass}>Employee</span>
              <select
                value={employee}
                onChange={(e) => setEmployee(e.target.value)}
                className={fieldClass}
              >
                {salaryEmployees.map((name) => (
                  <option key={name} value={name}>
                    {name}
                  </option>
                ))}
              </select>
            </label>

            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              <label className="block">
                <span className={labelClass}>Basic Salary</span>
                <input type="text" className={fieldClass} />
              </label>
              <label className="block">
                <span className={labelClass}>Salary Frequency</span>
                <select
                  value={frequency}
                  onChange={(e) => setFrequency(e.target.value)}
                  className={fieldClass}
                >
                  <option value="Select">Select</option>
                </select>
              </label>
              <label className="block">
                <span className={labelClass}>Allowances</span>
                <input type="text" className={fieldClass} />
              </label>
              <label className="block">
                <span className={labelClass}>Deductions</span>
                <input type="text" className={fieldClass} />
              </label>
              <label className="block">
                <span className={labelClass}>Effective Date</span>
                <input type="text" className={fieldClass} />
              </label>
            </div>

            <label className="inline-flex cursor-pointer items-center gap-2 text-[13px] text-[#1a1a1a]">
              <input
                type="checkbox"
                checked={overtimeEligible}
                onChange={(e) => setOvertimeEligible(e.target.checked)}
                className="h-4 w-4 accent-[var(--accent)]"
              />
              Overtime eligible
            </label>
          </div>
        </section>

        <section className="rounded-[4px] border border-card-border bg-card px-5 py-4">
          <h2 className="text-[12px] font-bold uppercase tracking-[0.06em] text-[#1a1a1a]">
            Compensation History
          </h2>
          <div className="mt-3 overflow-x-auto">
            <table className="w-full min-w-[420px] border-collapse text-left">
              <thead>
                <tr className="border-b border-card-border">
                  {[
                    "Effective Date",
                    "Basic Salary",
                    "Changed By",
                    "Reason",
                  ].map((col) => (
                    <th
                      key={col}
                      className="py-2.5 pr-3 text-[10.5px] font-semibold uppercase tracking-[0.08em] text-muted last:pr-0"
                    >
                      {col}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {compensationHistory.map((row, index) => (
                  <tr
                    key={index}
                    className="border-b border-card-border/80 last:border-b-0"
                  >
                    <td className="py-3.5 pr-3 text-[13px] text-[#1a1a1a]">
                      {row.effectiveDate}
                    </td>
                    <td className="py-3.5 pr-3 text-[13px] text-[#1a1a1a]">
                      {row.basicSalary}
                    </td>
                    <td className="py-3.5 pr-3 text-[13px] text-[#1a1a1a]">
                      {row.changedBy}
                    </td>
                    <td className="py-3.5 text-[13px] text-[#1a1a1a]">
                      {row.reason}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-[12px] text-muted-light">
            Every change keeps the old record and is written to the audit log.
          </p>
        </section>
      </div>
    </>
  );
}
