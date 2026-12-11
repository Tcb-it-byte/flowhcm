import Link from "next/link";
import { todayAttendanceEvents } from "@/data/employee-dashboard";

export function TodayAttendanceCard() {
  return (
    <section className="flex h-full flex-col rounded-[4px] border border-card-border bg-card">
      <div className="border-b border-card-border px-5 py-4">
        <h2 className="text-[13px] font-semibold text-[#1a1a1a]">
          Today&apos;s attendance
        </h2>
      </div>

      <ul className="flex-1 px-5">
        {todayAttendanceEvents.map((event, index) => (
          <li
            key={`${event.time}-${event.label}`}
            className={`flex items-center justify-between gap-4 py-3.5 ${
              index < todayAttendanceEvents.length - 1
                ? "border-b border-card-border"
                : ""
            }`}
          >
            <div className="flex min-w-0 items-baseline gap-5">
              <span className="w-[72px] shrink-0 text-[13px] font-semibold tabular-nums text-[#1a1a1a]">
                {event.time}
              </span>
              <span className="text-[13px] text-[#1a1a1a]">{event.label}</span>
            </div>
            <span className="shrink-0 rounded-[3px] bg-[#f3f3ee] px-1.5 py-0.5 text-[10.5px] font-semibold uppercase tracking-[0.04em] text-muted">
              {event.source}
            </span>
          </li>
        ))}
      </ul>

      <div className="mt-auto flex flex-wrap gap-2.5 border-t border-card-border px-5 py-4">
        <Link
          href="/employee/attendance"
          className="inline-flex h-9 items-center justify-center rounded-[4px] bg-accent px-3.5 text-[12.5px] font-semibold text-[#1a1a1a] transition-colors hover:bg-accent-hover"
        >
          View attendance
        </Link>
        <Link
          href="/employee/attendance/report-issue"
          className="inline-flex h-9 items-center justify-center rounded-[4px] border border-[#1a1a1a] bg-card px-3.5 text-[12.5px] font-semibold text-[#1a1a1a] transition-colors hover:bg-[#fafaf7]"
        >
          Submit attendance issue
        </Link>
      </div>
    </section>
  );
}
