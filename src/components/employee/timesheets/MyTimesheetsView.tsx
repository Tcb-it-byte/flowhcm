import Link from "next/link";
import { PageHeading } from "@/components/employee/PageHeading";
import { TopBar } from "@/components/employee/TopBar";
import {
  timesheetMetrics,
  timesheetRows,
  timesheetStatusStyles,
} from "@/data/employee-timesheets";

export function MyTimesheetsView() {
  return (
    <>
      <TopBar page="My Timesheets" />
      <PageHeading
        title="My Timesheets"
        actions={
          <>
            <button
              type="button"
              className="inline-flex h-9 items-center justify-center rounded-[4px] border border-[#1a1a1a] bg-card px-3.5 text-[12.5px] font-semibold text-[#1a1a1a] transition-colors hover:bg-[#fafaf7]"
            >
              Download
            </button>
            <button
              type="button"
              className="inline-flex h-9 items-center justify-center rounded-[4px] border border-[#1a1a1a] bg-card px-3.5 text-[12.5px] font-semibold text-[#1a1a1a] transition-colors hover:bg-[#fafaf7]"
            >
              Print
            </button>
          </>
        }
      />

      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 xl:grid-cols-4">
        {timesheetMetrics.map((metric) => (
          <div
            key={metric.label}
            className="rounded-[4px] border border-card-border bg-card px-4 py-3.5"
          >
            <p className="text-[12.5px] font-medium text-muted">{metric.label}</p>
            <p className="mt-2 text-[22px] font-bold leading-none tracking-tight text-[#1a1a1a]">
              {metric.value}
            </p>
          </div>
        ))}
      </div>

      <section className="mt-2.5 rounded-[4px] border border-card-border bg-card pb-2">
        <div className="border-b border-card-border px-5 py-4">
          <h2 className="text-[13px] font-semibold text-[#1a1a1a]">
            Daily timesheet
          </h2>
        </div>

        <div className="overflow-x-auto px-5">
          <table className="w-full min-w-[860px] text-left">
            <thead>
              <tr className="border-b border-card-border text-[10.5px] font-semibold uppercase tracking-[0.06em] text-muted">
                <th className="py-3 pr-3 font-semibold">Date</th>
                <th className="py-3 pr-3 font-semibold">Start</th>
                <th className="py-3 pr-3 font-semibold">End</th>
                <th className="py-3 pr-3 font-semibold">Break</th>
                <th className="py-3 pr-3 font-semibold">Net hours</th>
                <th className="py-3 pr-3 font-semibold">Source</th>
                <th className="py-3 pr-3 font-semibold">Status</th>
                <th className="py-3 font-semibold">Action</th>
              </tr>
            </thead>
            <tbody>
              {timesheetRows.map((row, index) => (
                <tr
                  key={row.dateKey}
                  className={index % 2 === 1 ? "bg-[#fafaf7]" : "bg-card"}
                >
                  <td className="py-3 pr-3 text-[13px] font-medium text-[#1a1a1a]">
                    {row.date}
                  </td>
                  <td className="py-3 pr-3 text-[13px] tabular-nums text-[#1a1a1a]">
                    {row.start ?? "—"}
                  </td>
                  <td className="py-3 pr-3 text-[13px] tabular-nums text-[#1a1a1a]">
                    {row.end ?? "—"}
                  </td>
                  <td className="py-3 pr-3 text-[13px] text-[#1a1a1a]">
                    {row.breakDuration ?? "—"}
                  </td>
                  <td className="py-3 pr-3 text-[13px] text-[#1a1a1a]">
                    {row.netHours ?? "—"}
                  </td>
                  <td className="py-3 pr-3 text-[13px] text-[#1a1a1a]">
                    {row.source}
                  </td>
                  <td className="py-3 pr-3">
                    <span
                      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${timesheetStatusStyles[row.status]}`}
                    >
                      {row.status}
                    </span>
                  </td>
                  <td className="py-3">
                    {row.action === "correction" ? (
                      <Link
                        href="/employee/timesheets/correction"
                        className="inline-flex h-8 items-center justify-center rounded-[4px] border border-[#1a1a1a] bg-card px-3 text-[12px] font-semibold text-[#1a1a1a] transition-colors hover:bg-[#fafaf7]"
                      >
                        Request correction
                      </Link>
                    ) : (
                      <Link
                        href={`/employee/attendance/detail?date=${row.dateKey}`}
                        className="inline-flex h-8 items-center justify-center rounded-[4px] border border-[#1a1a1a] bg-card px-3 text-[12px] font-semibold text-[#1a1a1a] transition-colors hover:bg-[#fafaf7]"
                      >
                        Details
                      </Link>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="px-5 py-3 text-[11.5px] text-muted">
          Filters: month, date range, status, tracking source, attendance
          exceptions.
        </p>
      </section>
    </>
  );
}
