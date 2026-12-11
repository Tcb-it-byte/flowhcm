import Link from "next/link";
import { PageHeading } from "@/components/employee/PageHeading";
import { TopBar } from "@/components/employee/TopBar";
import {
  calendarCellStyles,
  leaveCalendarLegend,
  leaveCalendarMonth,
  legendBadgeStyles,
} from "@/data/employee-leave-extra";

export function LeaveCalendarView() {
  return (
    <>
      <TopBar page="Leave Calendar" />
      <PageHeading
        title="Leave Calendar"
        actions={
          <Link
            href="/employee/leave"
            className="inline-flex h-9 items-center justify-center rounded-[4px] bg-accent px-3.5 text-[12.5px] font-semibold text-[#1a1a1a] transition-colors hover:bg-accent-hover"
          >
            Apply for leave
          </Link>
        }
      />

      <div className="grid grid-cols-1 items-start gap-2.5 pb-2 lg:grid-cols-[minmax(0,1.7fr)_minmax(240px,1fr)]">
        <section className="rounded-[4px] border border-card-border bg-card px-5 py-4">
          <div className="mb-4 flex items-center justify-between gap-3">
            <h2 className="text-[13px] font-semibold text-[#1a1a1a]">
              {leaveCalendarMonth.label}
            </h2>
          </div>

          <div className="grid grid-cols-7 gap-2">
            {leaveCalendarMonth.weekdays.map((day) => (
              <div
                key={day}
                className="px-1 pb-1 text-[10.5px] font-semibold uppercase tracking-[0.06em] text-muted"
              >
                {day}
              </div>
            ))}

            {leaveCalendarMonth.cells.map((cell, index) => {
              if (cell.kind === "empty" || cell.day === null) {
                return <div key={`empty-${index}`} className="min-h-[72px]" />;
              }

              const toneClass =
                cell.kind === "normal"
                  ? "border-card-border bg-card"
                  : `border-transparent ${calendarCellStyles[cell.kind]}`;

              return (
                <div
                  key={`${cell.day}-${index}`}
                  className={`min-h-[72px] rounded-[4px] border p-2 ${toneClass}`}
                >
                  <p className="text-[12.5px] font-semibold text-[#1a1a1a]">
                    {cell.day}
                  </p>
                  {cell.label ? (
                    <p className="mt-1 text-[10.5px] font-medium leading-tight text-current opacity-80">
                      {cell.label}
                    </p>
                  ) : null}
                </div>
              );
            })}
          </div>
        </section>

        <section className="rounded-[4px] border border-card-border bg-card px-5 py-4">
          <h2 className="text-[13px] font-semibold text-[#1a1a1a]">Legend</h2>
          <ul className="mt-3">
            {leaveCalendarLegend.map((item, index) => (
              <li
                key={item.label}
                className={`flex items-center justify-between gap-3 py-2.5 ${
                  index < leaveCalendarLegend.length - 1
                    ? "border-b border-card-border"
                    : ""
                }`}
              >
                <span className="text-[12.5px] text-[#1a1a1a]">{item.label}</span>
                <span
                  className={`shrink-0 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${legendBadgeStyles[item.tone]}`}
                >
                  {item.badge}
                </span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </>
  );
}
