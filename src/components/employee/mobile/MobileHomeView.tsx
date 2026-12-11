import Link from "next/link";
import { MobileChrome } from "@/components/employee/mobile/MobileChrome";
import { mobileHome } from "@/data/employee-mobile";

export function MobileHomeView() {
  return (
    <MobileChrome active="home">
      <h1 className="text-[22px] font-bold uppercase leading-tight tracking-[0.01em] text-[#1a1a1a]">
        {mobileHome.greeting}
      </h1>

      <section className="mt-4 rounded-[4px] border border-card-border bg-card px-4 py-4">
        <p className="text-[12px] font-medium text-muted">Today</p>
        <p className="mt-1.5 text-[24px] font-bold leading-none text-[#1a1a1a]">
          {mobileHome.today.status}
        </p>
        <p className="mt-2 text-[12.5px] text-muted">{mobileHome.today.detail}</p>
        <button
          type="button"
          className="mt-4 flex h-11 w-full items-center justify-center rounded-[4px] bg-accent text-[13px] font-semibold text-[#1a1a1a]"
        >
          {mobileHome.today.action}
        </button>
      </section>

      <div className="mt-2.5 grid grid-cols-2 gap-2.5">
        <Link
          href="/employee/mobile/leave"
          className="rounded-[4px] border border-card-border bg-card px-4 py-3.5"
        >
          <p className="text-[12px] font-medium text-muted">Leave</p>
          <p className="mt-2 text-[20px] font-bold leading-none text-[#1a1a1a]">
            {mobileHome.leaveBalance}
          </p>
        </Link>
        <Link
          href="/employee/mobile/payslips"
          className="rounded-[4px] border border-card-border bg-card px-4 py-3.5"
        >
          <p className="text-[12px] font-medium text-muted">Payslip</p>
          <p className="mt-2 text-[20px] font-bold leading-none text-[#1a1a1a]">
            {mobileHome.payslipPeriod}
          </p>
        </Link>
      </div>

      <section className="mt-2.5 rounded-[4px] border border-card-border bg-card px-4 py-4">
        <p className="text-[13px] font-semibold text-[#1a1a1a]">Announcements</p>
        <div className="mt-3 flex items-center justify-between gap-3">
          <p className="text-[13px] font-medium text-[#1a1a1a]">
            {mobileHome.announcement.title}
          </p>
          <span className="inline-flex shrink-0 items-center rounded-[3px] bg-[#f3ecd0] px-1.5 py-0.5 text-[10.5px] font-semibold text-[#7a6b1a]">
            {mobileHome.announcement.badge}
          </span>
        </div>
      </section>
    </MobileChrome>
  );
}
