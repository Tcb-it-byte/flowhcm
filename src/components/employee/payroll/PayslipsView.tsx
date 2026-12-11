import Link from "next/link";
import { PageHeading } from "@/components/employee/PageHeading";
import { TopBar } from "@/components/employee/TopBar";
import { publishedPayslips } from "@/data/employee-payslips";

const fieldClass =
  "h-10 w-full rounded-[4px] border border-card-border bg-white px-3 text-[13px] text-[#1a1a1a] outline-none focus:border-accent";

const labelClass =
  "mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.07em] text-muted";

export function PayslipsView() {
  return (
    <>
      <TopBar page="Payslips" />
      <PageHeading
        title="Payslips"
        actions={
          <Link
            href="/employee/payroll/queries"
            className="inline-flex h-9 items-center justify-center rounded-[4px] border border-[#1a1a1a] bg-card px-3.5 text-[12.5px] font-semibold text-[#1a1a1a] transition-colors hover:bg-[#fafaf7]"
          >
            Raise payroll query
          </Link>
        }
      />

      <section className="rounded-[4px] border border-card-border bg-card px-5 py-4">
        <h2 className="text-[13px] font-semibold text-[#1a1a1a]">Filters</h2>
        <div className="mt-3.5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:max-w-xl">
          <label className="block">
            <span className={labelClass}>Year</span>
            <select className={fieldClass} defaultValue="2026">
              <option>2026</option>
              <option>2025</option>
              <option>2024</option>
            </select>
          </label>
          <label className="block">
            <span className={labelClass}>Status</span>
            <select className={fieldClass} defaultValue="All">
              <option>All</option>
              <option>Paid</option>
            </select>
          </label>
        </div>
      </section>

      <section className="mt-2.5 rounded-[4px] border border-card-border bg-card pb-2">
        <div className="border-b border-card-border px-5 py-4">
          <h2 className="text-[13px] font-semibold text-[#1a1a1a]">
            Published payslips
          </h2>
        </div>

        <div className="overflow-x-auto px-5">
          <table className="w-full min-w-[980px] text-left">
            <thead>
              <tr className="border-b border-card-border text-[10.5px] font-semibold uppercase tracking-[0.06em] text-muted">
                <th className="py-3 pr-3 font-semibold">Pay period</th>
                <th className="py-3 pr-3 font-semibold">Gross earnings</th>
                <th className="py-3 pr-3 font-semibold">Total deductions</th>
                <th className="py-3 pr-3 font-semibold">Net salary</th>
                <th className="py-3 pr-3 font-semibold">Payment date</th>
                <th className="py-3 pr-3 font-semibold">Status</th>
                <th className="py-3 font-semibold">Action</th>
              </tr>
            </thead>
            <tbody>
              {publishedPayslips.map((row) => (
                <tr
                  key={row.periodKey}
                  className="border-b border-card-border last:border-b-0"
                >
                  <td className="py-3 pr-3 text-[13px] font-medium text-[#1a1a1a]">
                    {row.period}
                  </td>
                  <td className="py-3 pr-3 text-[13px] tabular-nums text-[#1a1a1a]">
                    {row.gross}
                  </td>
                  <td className="py-3 pr-3 text-[13px] tabular-nums text-[#1a1a1a]">
                    {row.deductions}
                  </td>
                  <td className="py-3 pr-3 text-[13px] font-semibold tabular-nums text-[#1a1a1a]">
                    {row.net}
                  </td>
                  <td className="py-3 pr-3 text-[13px] text-[#1a1a1a]">
                    {row.paymentDate}
                  </td>
                  <td className="py-3 pr-3">
                    <span className="inline-flex items-center rounded-full bg-[#e8f5e9] px-2.5 py-0.5 text-[11px] font-semibold text-[#2e7d32]">
                      {row.status}
                    </span>
                  </td>
                  <td className="py-3">
                    <div className="flex flex-wrap gap-1.5">
                      <Link
                        href={`/employee/payroll/payslips/${row.periodKey}`}
                        className="inline-flex h-8 items-center justify-center rounded-[4px] border border-[#1a1a1a] bg-card px-3 text-[12px] font-semibold text-[#1a1a1a] transition-colors hover:bg-[#fafaf7]"
                      >
                        View
                      </Link>
                      <button
                        type="button"
                        className="inline-flex h-8 items-center justify-center rounded-[4px] border border-[#1a1a1a] bg-card px-3 text-[12px] font-semibold text-[#1a1a1a] transition-colors hover:bg-[#fafaf7]"
                      >
                        PDF
                      </button>
                      <button
                        type="button"
                        className="inline-flex h-8 items-center justify-center rounded-[4px] border border-[#1a1a1a] bg-card px-3 text-[12px] font-semibold text-[#1a1a1a] transition-colors hover:bg-[#fafaf7]"
                      >
                        Print
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="px-5 py-3 text-[11.5px] text-muted">
          Only released payslips appear here. Draft payroll is hidden.
        </p>
      </section>
    </>
  );
}
