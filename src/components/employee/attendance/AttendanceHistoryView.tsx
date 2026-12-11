import Link from "next/link";
import { PageHeading } from "@/components/employee/PageHeading";
import { TopBar } from "@/components/employee/TopBar";
import {
  attendanceHistoryFilters,
  attendanceHistoryRows,
  historyStatusStyles,
} from "@/data/employee-attendance";

function detailHref(dateLabel: string) {
  // Design preview uses the shared detail screen for clocked days.
  return `/employee/attendance/detail?date=${encodeURIComponent(dateLabel)}`;
}

const fieldClass =
  "h-10 w-full rounded-[4px] border border-card-border bg-white px-3 text-[13px] text-[#1a1a1a] outline-none focus:border-accent";

const labelClass =
  "mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.07em] text-muted";

export function AttendanceHistoryView() {
  return (
    <>
      <TopBar page="Attendance History" />
      <PageHeading
        title="Attendance History"
        actions={
          <Link
            href="/employee/attendance"
            className="inline-flex h-9 items-center justify-center rounded-[4px] bg-accent px-3.5 text-[12.5px] font-semibold text-[#1a1a1a] transition-colors hover:bg-accent-hover"
          >
            Back to today
          </Link>
        }
      />

      <section className="rounded-[4px] border border-card-border bg-card px-5 py-4">
        <h2 className="text-[13px] font-semibold text-[#1a1a1a]">Filters</h2>
        <div className="mt-3.5 grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
          <label className="block">
            <span className={labelClass}>Month</span>
            <select className={fieldClass} defaultValue={attendanceHistoryFilters.month}>
              <option>{attendanceHistoryFilters.month}</option>
              <option>November 2026</option>
              <option>October 2026</option>
            </select>
          </label>
          <label className="block">
            <span className={labelClass}>Date range</span>
            <input
              className={fieldClass}
              defaultValue={attendanceHistoryFilters.dateRange}
              readOnly
            />
          </label>
          <label className="block">
            <span className={labelClass}>Status</span>
            <select className={fieldClass} defaultValue={attendanceHistoryFilters.status}>
              <option>All statuses</option>
              <option>Present</option>
              <option>Late</option>
              <option>Incomplete</option>
              <option>Working</option>
              <option>Rest day</option>
              <option>Holiday</option>
              <option>Approved leave</option>
            </select>
          </label>
          <label className="block">
            <span className={labelClass}>Tracking source</span>
            <select className={fieldClass} defaultValue={attendanceHistoryFilters.source}>
              <option>All sources</option>
              <option>GHL</option>
              <option>Manual fallback</option>
            </select>
          </label>
        </div>
      </section>

      <section className="mt-2.5 rounded-[4px] border border-card-border bg-card pb-2">
        <div className="border-b border-card-border px-5 py-4">
          <h2 className="text-[13px] font-semibold text-[#1a1a1a]">
            Daily attendance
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
              {attendanceHistoryRows.map((row, index) => (
                <tr
                  key={row.date}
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
                    {row.source ?? "—"}
                  </td>
                  <td className="py-3 pr-3">
                    <span
                      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${historyStatusStyles[row.status]}`}
                    >
                      {row.status}
                    </span>
                  </td>
                  <td className="py-3">
                    {row.canView ? (
                      <Link
                        href={detailHref(row.date)}
                        className="inline-flex h-8 items-center justify-center rounded-[4px] border border-[#1a1a1a] bg-card px-3 text-[12px] font-semibold text-[#1a1a1a] transition-colors hover:bg-[#fafaf7]"
                      >
                        View
                      </Link>
                    ) : (
                      <span className="text-[12.5px] text-muted-light">—</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="px-5 py-3 text-[11.5px] text-muted">
          Showing {attendanceHistoryRows.length} of 11 records · Late and early
          indicators appear only where a shift is assigned.
        </p>
      </section>
    </>
  );
}
