import Link from "next/link";
import { PageHeading } from "@/components/employee/PageHeading";
import { TopBar } from "@/components/employee/TopBar";
import { payslipDetail } from "@/data/employee-payslips";

const fieldClass =
  "h-10 w-full rounded-[4px] border border-card-border bg-[#fafaf7] px-3 text-[13px] text-[#1a1a1a]";

const labelClass =
  "mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.07em] text-muted";

export function PayslipDetailView() {
  return (
    <>
      <TopBar page="Payslip" />
      <PageHeading
        title={payslipDetail.title}
        actions={
          <>
            <button
              type="button"
              className="inline-flex h-9 items-center justify-center rounded-[4px] bg-accent px-3.5 text-[12.5px] font-semibold text-[#1a1a1a] transition-colors hover:bg-accent-hover"
            >
              Download PDF
            </button>
            <button
              type="button"
              className="inline-flex h-9 items-center justify-center rounded-[4px] border border-[#1a1a1a] bg-card px-3.5 text-[12.5px] font-semibold text-[#1a1a1a] transition-colors hover:bg-[#fafaf7]"
            >
              Print
            </button>
            <Link
              href="/employee/payroll/queries"
              className="inline-flex h-9 items-center justify-center rounded-[4px] border border-[#1a1a1a] bg-card px-3.5 text-[12.5px] font-semibold text-[#1a1a1a] transition-colors hover:bg-[#fafaf7]"
            >
              Raise query
            </Link>
          </>
        }
      />

      <section className="rounded-[4px] border border-card-border bg-card px-5 py-4">
        <h2 className="text-[13px] font-semibold text-[#1a1a1a]">
          Employee details
        </h2>
        <div className="mt-4 grid grid-cols-1 gap-3.5 sm:grid-cols-2 xl:grid-cols-4">
          <label className="block">
            <span className={labelClass}>Employee name</span>
            <div className={fieldClass}>{payslipDetail.employeeName}</div>
          </label>
          <label className="block">
            <span className={labelClass}>Employee ID</span>
            <div className={fieldClass}>{payslipDetail.employeeId}</div>
          </label>
          <label className="block">
            <span className={labelClass}>Department</span>
            <div className={fieldClass}>{payslipDetail.department}</div>
          </label>
          <label className="block">
            <span className={labelClass}>Designation</span>
            <div className={fieldClass}>{payslipDetail.designation}</div>
          </label>
        </div>
      </section>

      <div className="mt-2.5 grid grid-cols-1 gap-2.5 lg:grid-cols-2">
        <section className="rounded-[4px] border border-card-border bg-card px-5 py-4">
          <h2 className="text-[13px] font-semibold text-[#1a1a1a]">Earnings</h2>
          <ul className="mt-3">
            {payslipDetail.earnings.map((item, index) => (
              <li
                key={item.label}
                className={`flex items-center justify-between gap-3 py-2.5 text-[13px] ${
                  index < payslipDetail.earnings.length - 1
                    ? "border-b border-card-border"
                    : ""
                }`}
              >
                <span className="text-[#1a1a1a]">{item.label}</span>
                <span className="tabular-nums font-medium text-[#1a1a1a]">
                  {item.value}
                </span>
              </li>
            ))}
          </ul>
          <div className="mt-3 flex items-center justify-between border-t border-card-border pt-3 text-[13px] font-bold text-[#1a1a1a]">
            <span>Gross salary</span>
            <span className="tabular-nums">{payslipDetail.grossSalary}</span>
          </div>
        </section>

        <section className="rounded-[4px] border border-card-border bg-card px-5 py-4">
          <h2 className="text-[13px] font-semibold text-[#1a1a1a]">
            Deductions and adjustments
          </h2>
          <ul className="mt-3">
            {payslipDetail.deductions.map((item, index) => (
              <li
                key={item.label}
                className={`flex items-center justify-between gap-3 py-2.5 text-[13px] ${
                  index < payslipDetail.deductions.length - 1
                    ? "border-b border-card-border"
                    : ""
                }`}
              >
                <span className="text-[#1a1a1a]">{item.label}</span>
                <span className="tabular-nums font-medium text-[#1a1a1a]">
                  {item.value}
                </span>
              </li>
            ))}
          </ul>
          <div className="mt-3 flex items-center justify-between border-t border-card-border pt-3 text-[13px] font-bold text-[#1a1a1a]">
            <span>Total deductions</span>
            <span className="tabular-nums">
              {payslipDetail.totalDeductions}
            </span>
          </div>
        </section>
      </div>

      <div className="mt-2.5 grid grid-cols-1 gap-2.5 pb-2 lg:grid-cols-2">
        <section className="rounded-[4px] bg-dark-card px-5 py-4">
          <p className="text-[12.5px] font-medium text-white/65">Net salary</p>
          <p className="mt-2 text-[32px] font-bold leading-none tracking-tight text-accent">
            {payslipDetail.netSalary}
          </p>
          <p className="mt-2 text-[12px] text-white/65">{payslipDetail.netHint}</p>
        </section>

        <section className="rounded-[4px] border border-card-border bg-card px-5 py-4">
          <h2 className="text-[13px] font-semibold text-[#1a1a1a]">Payment</h2>
          <ul className="mt-3 space-y-2.5">
            <li className="flex items-center justify-between gap-3 text-[12.5px]">
              <span className="text-muted">Payment date</span>
              <span className="font-semibold text-[#1a1a1a]">
                {payslipDetail.paymentDate}
              </span>
            </li>
            <li className="flex items-center justify-between gap-3 text-[12.5px]">
              <span className="text-muted">Payment status</span>
              <span className="inline-flex items-center rounded-full bg-[#e8f5e9] px-2.5 py-0.5 text-[11px] font-semibold text-[#2e7d32]">
                {payslipDetail.paymentStatus}
              </span>
            </li>
          </ul>
          <p className="mt-3 border-t border-card-border pt-3 text-[11.5px] text-muted">
            {payslipDetail.paymentNote}
          </p>
        </section>
      </div>
    </>
  );
}
