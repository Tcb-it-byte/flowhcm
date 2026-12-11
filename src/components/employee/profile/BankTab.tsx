import Link from "next/link";
import { employeeProfileBank } from "@/data/employee-profile";

const fieldClass =
  "h-10 w-full rounded-[4px] border border-card-border bg-[#fafaf7] px-3 text-[13px] text-[#1a1a1a]";

const labelClass =
  "mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.07em] text-muted";

export function BankTab() {
  const data = employeeProfileBank;

  return (
    <section className="rounded-[4px] border border-card-border bg-card px-5 py-4">
      <h2 className="text-[13px] font-semibold text-[#1a1a1a]">
        Bank and payment information
      </h2>

      <div className="mt-4 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
        <label className="block">
          <span className={labelClass}>Bank name</span>
          <div className={fieldClass}>{data.bankName}</div>
        </label>
        <label className="block">
          <span className={labelClass}>Account holder name</span>
          <div className={fieldClass}>{data.accountHolderName}</div>
        </label>
        <label className="block">
          <span className={labelClass}>Account number</span>
          <div className={fieldClass}>{data.accountNumber}</div>
        </label>
        <label className="block">
          <span className={labelClass}>Payment method</span>
          <div className={fieldClass}>{data.paymentMethod}</div>
        </label>
      </div>

      <p className="mt-4 text-[11.5px] text-muted">{data.footer}</p>

      <Link
        href="/employee/profile/change"
        className="mt-4 inline-flex h-9 items-center justify-center rounded-[4px] bg-accent px-3.5 text-[12.5px] font-semibold text-[#1a1a1a] transition-colors hover:bg-accent-hover"
      >
        Request bank update
      </Link>
    </section>
  );
}
