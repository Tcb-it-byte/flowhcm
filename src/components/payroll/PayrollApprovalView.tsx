import Link from "next/link";
import { PayrollStatCard } from "@/components/payroll/PayrollStatCard";
import { PageHeader } from "@/components/super-admin/PageHeader";
import { decemberApproval } from "@/data/payroll";

export function PayrollApprovalView() {
  return (
    <>
      <PageHeader
        title={decemberApproval.title}
        subtitle={
          <span>
            <Link href="/super-admin/payroll" className="hover:text-[#1a1a1a]">
              Payroll & Salary
            </Link>
            {" / Approvals"}
          </span>
        }
        actions={
          <>
            <button
              type="button"
              className="inline-flex h-9 items-center rounded-[4px] border border-card-border bg-card px-3.5 text-[12.5px] font-semibold text-[#1a1a1a] transition-colors hover:bg-white"
            >
              Reject
            </button>
            <button
              type="button"
              className="inline-flex h-9 items-center rounded-[4px] border border-card-border bg-card px-3.5 text-[12.5px] font-semibold text-[#1a1a1a] transition-colors hover:bg-white"
            >
              Request revision
            </button>
            <button
              type="button"
              className="inline-flex h-9 items-center rounded-[4px] bg-accent px-3.5 text-[12px] font-bold uppercase tracking-[0.05em] text-[#1a1a1a] transition-colors hover:bg-accent-hover"
            >
              Approve Payroll
            </button>
          </>
        }
      />

      <div className="grid grid-cols-2 gap-2.5 lg:grid-cols-4">
        <PayrollStatCard
          label="Employees"
          value={decemberApproval.employees}
          accentTop={false}
        />
        <PayrollStatCard
          label="Gross"
          value={decemberApproval.gross}
          accentTop={false}
        />
        <PayrollStatCard
          label="Deductions"
          value={decemberApproval.deductions}
          accentTop={false}
        />
        <PayrollStatCard
          label="Net Payroll"
          value={decemberApproval.netPayroll}
          accentTop={false}
        />
      </div>

      <section className="mt-2.5 rounded-[4px] border border-card-border bg-card px-5 py-4">
        <h2 className="text-[12px] font-bold uppercase tracking-[0.06em] text-[#1a1a1a]">
          Employee Breakdown
        </h2>
        <div className="mt-3 overflow-x-auto">
          <table className="w-full min-w-[520px] border-collapse text-left">
            <thead>
              <tr className="border-b border-card-border">
                <th className="py-2.5 pr-4 text-[10.5px] font-semibold uppercase tracking-[0.08em] text-muted">
                  Employee
                </th>
                <th className="py-2.5 pr-4 text-right text-[10.5px] font-semibold uppercase tracking-[0.08em] text-muted">
                  Gross
                </th>
                <th className="py-2.5 pr-4 text-right text-[10.5px] font-semibold uppercase tracking-[0.08em] text-muted">
                  Deductions
                </th>
                <th className="py-2.5 text-right text-[10.5px] font-semibold uppercase tracking-[0.08em] text-muted">
                  Net
                </th>
              </tr>
            </thead>
            <tbody>
              {decemberApproval.breakdown.map((row) => (
                <tr
                  key={row.employee}
                  className="border-b border-card-border/80 last:border-b-0"
                >
                  <td className="py-3.5 pr-4 text-[13px] font-semibold text-[#1a1a1a]">
                    {row.employee}
                  </td>
                  <td className="py-3.5 pr-4 text-right text-[13px] text-[#1a1a1a]">
                    {row.gross}
                  </td>
                  <td className="py-3.5 pr-4 text-right text-[13px] text-[#1a1a1a]">
                    {row.deductions}
                  </td>
                  <td className="py-3.5 text-right text-[13px] font-semibold text-[#1a1a1a]">
                    {row.net}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-[12px] text-muted-light">
          Illustrative amounts only. Prepared by: {decemberApproval.preparedBy} ·
          Submitted: {decemberApproval.submitted}
        </p>
      </section>

      <section className="mt-2.5 rounded-[4px] border border-card-border bg-card px-5 py-4">
        <h2 className="text-[12px] font-bold uppercase tracking-[0.06em] text-[#1a1a1a]">
          Before You Approve
        </h2>
        <p className="mt-3 max-w-3xl text-[13px] leading-relaxed text-[#4a4a4a]">
          Approval locks this payroll run. Later changes need a documented
          adjustment or reversal. Tax withholding and overtime rules must come
          from verified rules or a payroll provider.
        </p>
      </section>
    </>
  );
}
