import Link from "next/link";
import { MobileChrome } from "@/components/employee/mobile/MobileChrome";
import {
  mobileLeaveBalances,
  mobileLeaveHistory,
  mobileLeaveStatusStyles,
} from "@/data/employee-mobile";

export function MobileLeaveView() {
  return (
    <MobileChrome active="leave">
      <section className="rounded-[4px] border border-card-border bg-card px-4 py-4">
        <p className="text-[13px] font-semibold text-[#1a1a1a]">Balances</p>
        <ul className="mt-2">
          {mobileLeaveBalances.map((row, index) => (
            <li
              key={row.label}
              className={`flex items-center justify-between gap-3 py-2.5 text-[13px] ${
                index < mobileLeaveBalances.length - 1
                  ? "border-b border-card-border"
                  : ""
              }`}
            >
              <span className="text-muted">{row.label}</span>
              <span className="font-semibold text-[#1a1a1a]">{row.value}</span>
            </li>
          ))}
        </ul>
      </section>

      <Link
        href="/employee/leave/apply"
        className="mt-2.5 flex h-11 w-full items-center justify-center rounded-[4px] bg-accent text-[13px] font-semibold text-[#1a1a1a]"
      >
        Apply for leave
      </Link>

      <section className="mt-2.5 rounded-[4px] border border-card-border bg-card px-4 py-4">
        <p className="text-[13px] font-semibold text-[#1a1a1a]">History</p>
        <ul className="mt-2">
          {mobileLeaveHistory.map((row, index) => (
            <li
              key={row.id}
              className={`flex items-center justify-between gap-3 py-3 ${
                index < mobileLeaveHistory.length - 1
                  ? "border-b border-card-border"
                  : ""
              }`}
            >
              <p className="text-[13px] font-semibold text-[#1a1a1a]">
                {row.id}{" "}
                <span className="font-medium text-muted">{row.dates}</span>
              </p>
              <span
                className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${mobileLeaveStatusStyles[row.status]}`}
              >
                {row.status}
              </span>
            </li>
          ))}
        </ul>
      </section>
    </MobileChrome>
  );
}
