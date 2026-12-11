import Link from "next/link";
import { PageHeading } from "@/components/employee/PageHeading";
import { TopBar } from "@/components/employee/TopBar";
import {
  employeePayrollSummary,
  recentPayslips,
} from "@/data/employee-payroll";

export function MyPayrollView() {
  return (
    <>
      <TopBar page="My Payroll" />
      <PageHeading
        title="My Payroll"
        actions={
          <Link
            href="/employee/payroll/payslips"
            className="inline-flex h-9 items-center justify-center rounded-[4px] bg-accent px-3.5 text-[12.5px] font-semibold text-[#1a1a1a] transition-colors hover:bg-accent-hover"
          >
            View payslips
          </Link>
        }
      />

      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-[4px] bg-dark-card px-4 py-3.5">
          <p className="text-[12.5px] font-medium text-white/65">
            Latest net salary
          </p>
          <p className="mt-2 text-[28px] font-bold leading-none tracking-tight text-accent">
            {employeePayrollSummary.latestNet}
          </p>
          <p className="mt-2 text-[11.5px] text-white/65">
            {employeePayrollSummary.latestHint}
          </p>
        </div>

        <div className="rounded-[4px] border border-card-border bg-card px-4 py-3.5">
          <p className="text-[12.5px] font-medium text-muted">
            Current pay period
          </p>
          <p className="mt-2 text-[22px] font-bold leading-none tracking-tight text-[#1a1a1a]">
            {employeePayrollSummary.currentPayPeriod}
          </p>
        </div>

        <div className="rounded-[4px] border border-card-border bg-card px-4 py-3.5">
          <p className="text-[12.5px] font-medium text-muted">Payment status</p>
          <p className="mt-2 text-[22px] font-bold leading-none tracking-tight text-[#1a1a1a]">
            {employeePayrollSummary.paymentStatus}
          </p>
          <span className="mt-2 inline-flex items-center rounded-[3px] bg-[#e8f5e9] px-1.5 py-0.5 text-[10.5px] font-semibold leading-none text-[#2e7d32]">
            {employeePayrollSummary.paymentBadge}
          </span>
        </div>

        <div className="rounded-[4px] border border-card-border bg-card px-4 py-3.5">
          <p className="text-[12.5px] font-medium text-muted">
            Last payment date
          </p>
          <p className="mt-2 text-[22px] font-bold leading-none tracking-tight text-[#1a1a1a]">
            {employeePayrollSummary.lastPaymentDate}
          </p>
        </div>

        <div className="rounded-[4px] border border-card-border bg-card px-4 py-3.5">
          <p className="text-[12.5px] font-medium text-muted">Next payday</p>
          <p className="mt-2 text-[22px] font-bold leading-none tracking-tight text-[#1a1a1a]">
            {employeePayrollSummary.nextPayday}
          </p>
        </div>

        <div className="rounded-[4px] border border-card-border bg-card px-4 py-3.5">
          <p className="text-[12.5px] font-medium text-muted">Latest payslip</p>
          <p className="mt-2 text-[22px] font-bold leading-none tracking-tight text-[#1a1a1a]">
            {employeePayrollSummary.latestPayslip}
          </p>
        </div>

        <div className="rounded-[4px] border border-card-border bg-card px-4 py-3.5">
          <p className="text-[12.5px] font-medium text-muted">
            Available payslips
          </p>
          <p className="mt-2 text-[22px] font-bold leading-none tracking-tight text-[#1a1a1a]">
            {employeePayrollSummary.availablePayslips}
          </p>
        </div>
      </div>

      <section
        id="recent-payslips"
        className="mt-2.5 rounded-[4px] border border-card-border bg-card pb-2"
      >
        <div className="border-b border-card-border px-5 py-4">
          <h2 className="text-[13px] font-semibold text-[#1a1a1a]">
            Recent payslips
          </h2>
        </div>

        <div className="overflow-x-auto px-5">
          <table className="w-full min-w-[720px] text-left">
            <thead>
              <tr className="border-b border-card-border text-[10.5px] font-semibold uppercase tracking-[0.06em] text-muted">
                <th className="py-3 pr-3 font-semibold">Pay period</th>
                <th className="py-3 pr-3 font-semibold">Gross</th>
                <th className="py-3 pr-3 font-semibold">Deductions</th>
                <th className="py-3 pr-3 font-semibold">Net</th>
                <th className="py-3 pr-3 font-semibold">Status</th>
                <th className="py-3 font-semibold">Action</th>
              </tr>
            </thead>
            <tbody>
              {recentPayslips.map((row, index) => (
                <tr
                  key={row.period}
                  className={index % 2 === 1 ? "bg-[#fafaf7]" : "bg-card"}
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
                  <td className="py-3 pr-3">
                    <span className="inline-flex items-center rounded-full bg-[#e8f5e9] px-2.5 py-0.5 text-[11px] font-semibold text-[#2e7d32]">
                      {row.status}
                    </span>
                  </td>
                  <td className="py-3">
                    <Link
                      href={`/employee/payroll/payslips/${row.periodKey}`}
                      className="inline-flex h-8 items-center justify-center rounded-[4px] border border-[#1a1a1a] bg-card px-3 text-[12px] font-semibold text-[#1a1a1a] transition-colors hover:bg-[#fafaf7]"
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
