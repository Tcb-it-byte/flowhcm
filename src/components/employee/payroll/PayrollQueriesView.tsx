"use client";

import { PageHeading } from "@/components/employee/PageHeading";
import { TopBar } from "@/components/employee/TopBar";
import {
  payrollQueries,
  payrollQueryCategoriesHint,
  payrollQueryFormDefaults,
  payrollQueryStatusStyles,
} from "@/data/employee-payslips";

const fieldClass =
  "h-10 w-full rounded-[4px] border border-card-border bg-white px-3 text-[13px] text-[#1a1a1a] outline-none focus:border-accent";

const labelClass =
  "mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.07em] text-muted";

export function PayrollQueriesView() {
  return (
    <>
      <TopBar page="Payroll Queries" />
      <PageHeading
        title="Payroll Queries"
        actions={
          <a
            href="#raise-query"
            className="inline-flex h-9 items-center justify-center rounded-[4px] bg-accent px-3.5 text-[12.5px] font-semibold text-[#1a1a1a] transition-colors hover:bg-accent-hover"
          >
            Raise query
          </a>
        }
      />

      <div className="grid grid-cols-1 items-start gap-2.5 pb-2 lg:grid-cols-[minmax(0,1.35fr)_minmax(300px,1fr)]">
        <section className="rounded-[4px] border border-card-border bg-card">
          <div className="border-b border-card-border px-5 py-4">
            <h2 className="text-[13px] font-semibold text-[#1a1a1a]">
              My queries
            </h2>
          </div>

          <div className="overflow-x-auto px-5">
            <table className="w-full min-w-[560px] text-left">
              <thead>
                <tr className="border-b border-card-border text-[10.5px] font-semibold uppercase tracking-[0.06em] text-muted">
                  <th className="py-3 pr-3 font-semibold">Query ID</th>
                  <th className="py-3 pr-3 font-semibold">Category</th>
                  <th className="py-3 pr-3 font-semibold">Payslip</th>
                  <th className="py-3 pr-3 font-semibold">Status</th>
                  <th className="py-3 font-semibold">Updated</th>
                </tr>
              </thead>
              <tbody>
                {payrollQueries.map((row) => (
                  <tr
                    key={row.id}
                    className="border-b border-card-border last:border-b-0"
                  >
                    <td className="py-3 pr-3 text-[13px] font-medium text-[#1a1a1a]">
                      {row.id}
                    </td>
                    <td className="py-3 pr-3 text-[13px] text-[#1a1a1a]">
                      {row.category}
                    </td>
                    <td className="py-3 pr-3 text-[13px] text-[#1a1a1a]">
                      {row.payslip}
                    </td>
                    <td className="py-3 pr-3">
                      <span
                        className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${payrollQueryStatusStyles[row.status]}`}
                      >
                        {row.status}
                      </span>
                    </td>
                    <td className="py-3 text-[13px] text-[#1a1a1a]">
                      {row.updated}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section
          id="raise-query"
          className="rounded-[4px] border border-card-border bg-card px-5 py-4"
        >
          <h2 className="text-[13px] font-semibold text-[#1a1a1a]">
            Raise a payroll query
          </h2>

          <form className="mt-4 space-y-3.5" onSubmit={(e) => e.preventDefault()}>
            <label className="block">
              <span className={labelClass}>Category (Required)</span>
              <input
                className={fieldClass}
                defaultValue={payrollQueryFormDefaults.category}
              />
            </label>
            <label className="block">
              <span className={labelClass}>Related payslip</span>
              <input
                className={fieldClass}
                defaultValue={payrollQueryFormDefaults.relatedPayslip}
              />
            </label>
            <label className="block">
              <span className={labelClass}>Description (Required)</span>
              <textarea
                rows={4}
                className="w-full rounded-[4px] border border-card-border bg-white px-3 py-2.5 text-[13px] text-[#1a1a1a] outline-none focus:border-accent"
                defaultValue={payrollQueryFormDefaults.description}
              />
            </label>
            <label className="block">
              <span className={labelClass}>Attachment</span>
              <span
                className={`${fieldClass} inline-flex cursor-pointer items-center text-muted`}
              >
                Upload file (optional)
                <input type="file" className="sr-only" />
              </span>
            </label>

            <p className="text-[11.5px] leading-relaxed text-muted">
              {payrollQueryCategoriesHint}
            </p>

            <button
              type="submit"
              className="inline-flex h-9 items-center justify-center rounded-[4px] bg-accent px-3.5 text-[12.5px] font-semibold text-[#1a1a1a] transition-colors hover:bg-accent-hover"
            >
              Submit query
            </button>
          </form>
        </section>
      </div>
    </>
  );
}
