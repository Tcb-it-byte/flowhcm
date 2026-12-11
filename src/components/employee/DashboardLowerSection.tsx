import { ArrowUp } from "lucide-react";
import {
  announcementPriorityStyles,
  announcementReadStyles,
} from "@/data/employee-announcements";
import {
  attendanceCalendarDays,
  attendanceCalendarMonth,
  calendarLegend,
  calendarStatusStyles,
  dashboardLeaveSummary,
  dashboardLowerAnnouncements,
  dashboardPayrollSummary,
  dashboardRecentActivity,
  type CalendarDayStatus,
} from "@/data/employee-dashboard-lower";

const weekdays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"] as const;

function dayCellClass(status: CalendarDayStatus) {
  if (status === "empty") return "invisible";
  if (status === "rest") return "bg-[#f0eee6] text-muted";
  if (status === "plain") return "bg-transparent text-[#1a1a1a]";
  return calendarStatusStyles[status];
}

function dayLabel(status: CalendarDayStatus, day: number | null) {
  if (day == null) return "";
  if (status === "rest" || status === "plain" || status === "empty") {
    return String(day);
  }
  return `${day}\n${status}`;
}

export function DashboardLowerSection() {
  return (
    <div className="mt-2.5 space-y-2.5 pb-2">
      <div className="grid grid-cols-1 items-start gap-2.5 lg:grid-cols-[minmax(0,1.55fr)_minmax(280px,1fr)]">
        <section className="rounded-[4px] border border-card-border bg-card px-5 py-4">
          <h2 className="text-[13px] font-semibold text-[#1a1a1a]">
            Attendance calendar · {attendanceCalendarMonth}
          </h2>

          <div className="mt-4 grid grid-cols-7 gap-1.5">
            {weekdays.map((day) => (
              <div
                key={day}
                className="pb-1 text-center text-[10.5px] font-semibold uppercase tracking-[0.06em] text-muted"
              >
                {day}
              </div>
            ))}
            {attendanceCalendarDays.map((cell, index) => {
              const labeled =
                cell.status !== "rest" &&
                cell.status !== "plain" &&
                cell.status !== "empty" &&
                cell.day != null;

              return (
                <div
                  key={`${cell.day ?? "e"}-${index}`}
                  className={`flex min-h-[44px] flex-col items-center justify-center rounded-[4px] px-1 py-1.5 text-center ${dayCellClass(cell.status)}`}
                  aria-hidden={cell.status === "empty"}
                >
                  {cell.day != null ? (
                    <>
                      <span className="text-[12px] font-semibold leading-none">
                        {cell.day}
                      </span>
                      {labeled ? (
                        <span className="mt-1 text-[9.5px] font-semibold leading-none">
                          {cell.status}
                        </span>
                      ) : null}
                    </>
                  ) : null}
                  <span className="sr-only">
                    {dayLabel(cell.status, cell.day)}
                  </span>
                </div>
              );
            })}
          </div>

          <p className="mt-3 text-[11px] leading-relaxed text-muted">
            {calendarLegend}
          </p>
        </section>

        <div className="flex flex-col gap-2.5">
          <section className="rounded-[4px] border border-card-border bg-card px-5 py-4">
            <h2 className="text-[13px] font-semibold text-[#1a1a1a]">
              Leave summary
            </h2>
            <ul className="mt-3">
              {dashboardLeaveSummary.map((row, index) => (
                <li
                  key={row.label}
                  className={`flex items-center justify-between gap-3 py-2.5 text-[12.5px] ${
                    index < dashboardLeaveSummary.length - 1
                      ? "border-b border-card-border"
                      : ""
                  }`}
                >
                  <span className="text-muted">{row.label}</span>
                  <span className="font-semibold text-[#1a1a1a]">
                    {row.value}
                  </span>
                </li>
              ))}
            </ul>
          </section>

          <section className="rounded-[4px] bg-sidebar px-5 py-4">
            <h2 className="text-[13px] font-semibold text-white">
              Payroll summary
            </h2>
            <p className="mt-3 text-[22px] font-bold leading-none tracking-tight text-accent">
              {dashboardPayrollSummary.period}
            </p>
            <p className="mt-2 text-[12.5px] text-white/70">
              {dashboardPayrollSummary.detail}
            </p>
          </section>
        </div>
      </div>

      <div className="grid grid-cols-1 items-start gap-2.5 lg:grid-cols-2">
        <section className="rounded-[4px] border border-card-border bg-card px-5 py-4">
          <h2 className="text-[13px] font-semibold text-[#1a1a1a]">
            Recent activity
          </h2>
          <ul className="mt-3">
            {dashboardRecentActivity.map((row, index) => (
              <li
                key={row.label}
                className={`flex items-center justify-between gap-3 py-2.5 text-[12.5px] ${
                  index < dashboardRecentActivity.length - 1
                    ? "border-b border-card-border"
                    : ""
                }`}
              >
                <span className="text-[#1a1a1a]">{row.label}</span>
                <span className="shrink-0 font-semibold text-muted">
                  {row.time}
                </span>
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-[4px] border border-card-border bg-card px-5 py-4">
          <h2 className="text-[13px] font-semibold text-[#1a1a1a]">
            Announcements
          </h2>
          <ul className="mt-3 space-y-3.5">
            {dashboardLowerAnnouncements.map((item) => (
              <li key={item.id} className="border-b border-card-border pb-3.5 last:border-b-0 last:pb-0">
                <p className="text-[13px] font-semibold text-[#1a1a1a]">
                  {item.title}
                </p>
                <p className="mt-0.5 text-[12px] text-muted">
                  {item.description}
                </p>
                <div className="mt-2 flex flex-wrap items-center gap-1.5">
                  <span className="inline-flex items-center rounded-[3px] bg-[#ececec] px-1.5 py-0.5 text-[10.5px] font-semibold text-[#616161]">
                    {item.category}
                  </span>
                  <span
                    className={`inline-flex items-center rounded-[3px] px-1.5 py-0.5 text-[10.5px] font-semibold ${announcementPriorityStyles[item.priority]}`}
                  >
                    {item.priority}
                  </span>
                  <span className="text-[11px] text-muted">{item.dates}</span>
                  <span
                    className={`inline-flex items-center rounded-[3px] px-1.5 py-0.5 text-[10.5px] font-semibold ${announcementReadStyles[item.status]}`}
                  >
                    {item.status}
                  </span>
                </div>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <div className="flex justify-end pt-1">
        <a
          href="#employee-dashboard-top"
          className="inline-flex h-9 items-center justify-center gap-1.5 rounded-[4px] border border-[#1a1a1a] bg-card px-3.5 text-[12.5px] font-semibold text-[#1a1a1a] transition-colors hover:bg-[#fafaf7]"
        >
          <ArrowUp className="h-3.5 w-3.5" strokeWidth={2} />
          Back to top
        </a>
      </div>
    </div>
  );
}
