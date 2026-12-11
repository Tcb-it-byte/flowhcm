import Link from "next/link";
import { PageHeading } from "@/components/employee/PageHeading";
import { TopBar } from "@/components/employee/TopBar";
import {
  attendanceDetail,
  detailProcessingStyles,
} from "@/data/employee-attendance-extra";

const adjustmentStyles = {
  success: "bg-[#e8f5e9] text-[#2e7d32]",
  pending: "bg-[#f3ecd0] text-[#7a6b1a]",
} as const;

export function AttendanceDetailView() {
  return (
    <>
      <TopBar page="Attendance Detail" />
      <PageHeading
        title={attendanceDetail.title}
        actions={
          <>
            <Link
              href="/employee/timesheets/correction"
              className="inline-flex h-9 items-center justify-center rounded-[4px] bg-accent px-3.5 text-[12.5px] font-semibold text-[#1a1a1a] transition-colors hover:bg-accent-hover"
            >
              Request correction
            </Link>
            <Link
              href="/employee/attendance/history"
              className="inline-flex h-9 items-center justify-center rounded-[4px] border border-[#1a1a1a] bg-card px-3.5 text-[12.5px] font-semibold text-[#1a1a1a] transition-colors hover:bg-[#fafaf7]"
            >
              Back
            </Link>
          </>
        }
      />

      <div className="grid grid-cols-1 items-start gap-2.5 pb-2 lg:grid-cols-[minmax(0,1.55fr)_minmax(280px,1fr)]">
        <div className="flex flex-col gap-2.5">
          <section className="rounded-[4px] border border-card-border bg-card">
            <div className="border-b border-card-border px-5 py-4">
              <h2 className="text-[13px] font-semibold text-[#1a1a1a]">
                Original attendance events
              </h2>
            </div>

            <div className="overflow-x-auto px-5">
              <table className="w-full min-w-[560px] text-left">
                <thead>
                  <tr className="border-b border-card-border text-[10.5px] font-semibold uppercase tracking-[0.06em] text-muted">
                    <th className="py-3 pr-3 font-semibold">Time</th>
                    <th className="py-3 pr-3 font-semibold">Event</th>
                    <th className="py-3 pr-3 font-semibold">Source</th>
                    <th className="py-3 font-semibold">Processing</th>
                  </tr>
                </thead>
                <tbody>
                  {attendanceDetail.events.map((row) => (
                    <tr
                      key={`${row.time}-${row.event}`}
                      className="border-b border-card-border last:border-b-0"
                    >
                      <td className="py-3 pr-3 text-[13px] font-semibold tabular-nums text-[#1a1a1a]">
                        {row.time}
                      </td>
                      <td className="py-3 pr-3 text-[13px] text-[#1a1a1a]">
                        {row.event}
                      </td>
                      <td className="py-3 pr-3 text-[13px] text-[#1a1a1a]">
                        {row.source}
                      </td>
                      <td className="py-3">
                        <span
                          className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${detailProcessingStyles[row.processing]}`}
                        >
                          {row.processing}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className="rounded-[4px] border border-card-border bg-card px-5 py-4">
            <h2 className="text-[13px] font-semibold text-[#1a1a1a]">
              HR adjustments and correction history
            </h2>
            <ul className="mt-3">
              {attendanceDetail.adjustments.map((item, index) => (
                <li
                  key={item.label}
                  className={`flex items-center justify-between gap-3 py-3 ${
                    index < attendanceDetail.adjustments.length - 1
                      ? "border-b border-card-border"
                      : ""
                  }`}
                >
                  <span className="min-w-0 text-[13px] text-[#1a1a1a]">
                    {item.label}
                  </span>
                  <span
                    className={`shrink-0 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${adjustmentStyles[item.tone]}`}
                  >
                    {item.tag}
                  </span>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <div className="flex flex-col gap-2.5">
          <section className="rounded-[4px] border border-card-border bg-card px-5 py-4">
            <h2 className="text-[13px] font-semibold text-[#1a1a1a]">Summary</h2>
            <ul className="mt-3 space-y-2.5">
              <li className="flex items-center justify-between gap-3 text-[12.5px]">
                <span className="text-muted">Scheduled shift</span>
                <span className="font-semibold text-[#1a1a1a]">
                  {attendanceDetail.summary.scheduledShift}
                </span>
              </li>
              <li className="flex items-center justify-between gap-3 text-[12.5px]">
                <span className="text-muted">Break intervals</span>
                <span className="font-semibold text-[#1a1a1a]">
                  {attendanceDetail.summary.breakIntervals}
                </span>
              </li>
              <li className="flex items-center justify-between gap-3 text-[12.5px]">
                <span className="text-muted">Net working hours</span>
                <span className="font-semibold text-[#1a1a1a]">
                  {attendanceDetail.summary.netWorkingHours}
                </span>
              </li>
              <li className="flex items-center justify-between gap-3 text-[12.5px]">
                <span className="text-muted">Final status</span>
                <span className="inline-flex items-center rounded-full bg-[#f3ecd0] px-2.5 py-0.5 text-[11px] font-semibold text-[#7a6b1a]">
                  {attendanceDetail.summary.finalStatus}
                </span>
              </li>
            </ul>
          </section>

          <section className="rounded-[4px] border border-card-border bg-card px-5 py-4">
            <h2 className="text-[13px] font-semibold text-[#1a1a1a]">
              Idle events (GHL)
            </h2>
            <ul className="mt-3 space-y-2.5">
              <li className="flex items-center justify-between gap-3 text-[12.5px]">
                <span className="text-muted">Time range</span>
                <span className="font-semibold text-[#1a1a1a]">
                  {attendanceDetail.idle.range}
                </span>
              </li>
              <li className="flex items-center justify-between gap-3 text-[12.5px]">
                <span className="text-muted">Duration</span>
                <span className="font-semibold text-[#1a1a1a]">
                  {attendanceDetail.idle.duration}
                </span>
              </li>
            </ul>
            <p className="mt-3 text-[11.5px] text-muted">
              {attendanceDetail.idle.note}
            </p>
          </section>

          <section className="rounded-[4px] border border-card-border bg-card px-5 py-4">
            <h2 className="text-[13px] font-semibold text-[#1a1a1a]">Note</h2>
            <p className="mt-2 text-[13px] leading-relaxed text-[#1a1a1a]">
              {attendanceDetail.note}
            </p>
          </section>
        </div>
      </div>
    </>
  );
}
