import Link from "next/link";
import { AttendanceTabs } from "@/components/employee/AttendanceTabs";
import { PageHeading } from "@/components/employee/PageHeading";
import { TopBar } from "@/components/employee/TopBar";
import { TimelineList } from "@/components/employee/attendance/TimelineList";
import { ghlToday } from "@/data/employee-attendance";

export function GhlTodayView() {
  return (
    <>
      <TopBar page="Attendance & Time" />
      <PageHeading
        title="My Attendance & Time"
        actions={<AttendanceTabs active="today" />}
      />

      <div className="grid grid-cols-1 items-start gap-2.5 pb-2 lg:grid-cols-[minmax(0,1.55fr)_minmax(280px,1fr)]">
        <div className="flex flex-col gap-2.5">
          <section className="rounded-[4px] border border-card-border bg-card px-5 py-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-[12.5px] font-medium text-muted">
                {ghlToday.statusLabel}
              </p>
              <span className="inline-flex items-center rounded-[3px] bg-[#e8f5e9] px-1.5 py-0.5 text-[10.5px] font-semibold leading-none text-[#2e7d32]">
                {ghlToday.trackingBadge}
              </span>
            </div>

            <h2 className="mt-3 text-[28px] font-bold leading-none tracking-tight text-[#1a1a1a]">
              {ghlToday.status}
            </h2>
            <p className="mt-2 text-[12.5px] text-muted">{ghlToday.shiftLine}</p>

            <div className="mt-4 grid grid-cols-1 gap-2.5 border-t border-card-border pt-4 sm:grid-cols-3">
              {[
                { label: "Session so far", value: ghlToday.sessionSoFar },
                { label: "Breaks", value: ghlToday.breaks },
                { label: "Net working time", value: ghlToday.netWorking },
              ].map((stat) => (
                <div key={stat.label}>
                  <p className="text-[11.5px] font-medium text-muted">
                    {stat.label}
                  </p>
                  <p className="mt-1.5 text-[20px] font-bold leading-none tracking-tight text-[#1a1a1a]">
                    {stat.value}
                  </p>
                </div>
              ))}
            </div>

            <p className="mt-4 text-[11.5px] leading-relaxed text-muted">
              {ghlToday.footer}
            </p>
          </section>

          <section className="rounded-[4px] border border-card-border bg-card px-5 py-4">
            <h2 className="text-[13px] font-semibold text-[#1a1a1a]">
              Today&apos;s work timeline
            </h2>
            <div className="mt-1">
              <TimelineList events={ghlToday.timeline} />
            </div>
          </section>
        </div>

        <div className="flex flex-col gap-2.5">
          <section className="rounded-[4px] border border-card-border bg-card px-5 py-4">
            <h2 className="text-[13px] font-semibold text-[#1a1a1a]">
              Idle events (GHL)
            </h2>

            <div className="mt-3 overflow-x-auto">
              <table className="w-full min-w-[280px] text-left">
                <thead>
                  <tr className="border-b border-card-border text-[10.5px] font-semibold uppercase tracking-[0.06em] text-muted">
                    <th className="pb-2 pr-3 font-semibold">Start – End</th>
                    <th className="pb-2 pr-3 font-semibold">Duration</th>
                    <th className="pb-2 font-semibold">Review</th>
                  </tr>
                </thead>
                <tbody>
                  {ghlToday.idleEvents.map((row) => (
                    <tr
                      key={row.range}
                      className="border-b border-card-border last:border-b-0"
                    >
                      <td className="py-2.5 pr-3 text-[12.5px] text-[#1a1a1a]">
                        {row.range}
                      </td>
                      <td className="py-2.5 pr-3 text-[12.5px] text-[#1a1a1a]">
                        {row.duration}
                      </td>
                      <td className="py-2.5">
                        <span
                          className={`inline-flex items-center rounded-[3px] px-1.5 py-0.5 text-[10.5px] font-semibold leading-none ${
                            row.review === "Reviewed"
                              ? "bg-[#e8f5e9] text-[#2e7d32]"
                              : "bg-[#ececec] text-[#616161]"
                          }`}
                        >
                          {row.review}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p className="mt-3 text-[11.5px] leading-relaxed text-muted">
              Idle time is detected by GHL and is separate from approved breaks.
            </p>
          </section>

          <section className="rounded-[4px] border border-card-border bg-card px-5 py-4">
            <h2 className="text-[13px] font-semibold text-[#1a1a1a]">
              Need to fix something?
            </h2>
            <div className="mt-3.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              <Link
                href="/employee/attendance/report-issue"
                className="inline-flex h-10 items-center justify-center rounded-[4px] border border-[#1a1a1a] bg-card px-3 text-center text-[12.5px] font-semibold text-[#1a1a1a] transition-colors hover:bg-[#fafaf7]"
              >
                Report GHL issue
              </Link>
              <Link
                href="/employee/timesheets/correction"
                className="inline-flex h-10 items-center justify-center rounded-[4px] border border-[#1a1a1a] bg-card px-3 text-center text-[12.5px] font-semibold text-[#1a1a1a] transition-colors hover:bg-[#fafaf7]"
              >
                Request correction
              </Link>
            </div>
          </section>

          <section className="rounded-[4px] border border-card-border bg-card px-5 py-4">
            <h2 className="text-[13px] font-semibold text-[#1a1a1a]">
              Tracking details
            </h2>
            <ul className="mt-3 space-y-2.5">
              {ghlToday.trackingDetails.map((item) => (
                <li
                  key={item.label}
                  className="flex items-center justify-between gap-3 text-[12.5px]"
                >
                  <span className="text-muted">{item.label}</span>
                  <span className="font-semibold text-[#1a1a1a]">
                    {item.value}
                  </span>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </>
  );
}
