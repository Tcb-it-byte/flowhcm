import Link from "next/link";
import { PageHeading } from "@/components/employee/PageHeading";
import { TopBar } from "@/components/employee/TopBar";
import {
  leaveHistoryFilters,
  leaveHistoryRows,
  leaveHistoryStatusStyles,
} from "@/data/employee-leave-extra";

const fieldClass =
  "h-10 w-full rounded-[4px] border border-card-border bg-white px-3 text-[13px] text-[#1a1a1a] outline-none focus:border-accent";

const labelClass =
  "mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.07em] text-muted";

export function LeaveHistoryView() {
  return (
    <>
      <TopBar page="Leave History" />
      <PageHeading
        title="Leave History"
        actions={
          <Link
            href="/employee/leave"
            className="inline-flex h-9 items-center justify-center rounded-[4px] bg-accent px-3.5 text-[12.5px] font-semibold text-[#1a1a1a] transition-colors hover:bg-accent-hover"
          >
            Apply for leave
          </Link>
        }
      />

      <section className="rounded-[4px] border border-card-border bg-card px-5 py-4">
        <h2 className="text-[13px] font-semibold text-[#1a1a1a]">Filters</h2>
        <div className="mt-3.5 grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
          <label className="block">
            <span className={labelClass}>Year</span>
            <select className={fieldClass} defaultValue={leaveHistoryFilters.year}>
              <option>2026</option>
              <option>2025</option>
              <option>2024</option>
            </select>
          </label>
          <label className="block">
            <span className={labelClass}>Leave type</span>
            <select
              className={fieldClass}
              defaultValue={leaveHistoryFilters.leaveType}
            >
              <option>All types</option>
              <option>Annual</option>
              <option>Sick</option>
              <option>Personal</option>
              <option>Emergency</option>
              <option>Unpaid</option>
            </select>
          </label>
          <label className="block">
            <span className={labelClass}>Status</span>
            <select
              className={fieldClass}
              defaultValue={leaveHistoryFilters.status}
            >
              <option>All statuses</option>
              <option>Pending</option>
              <option>Approved</option>
              <option>Rejected</option>
              <option>Cancelled</option>
            </select>
          </label>
          <label className="block">
            <span className={labelClass}>Date range</span>
            <input
              className={fieldClass}
              defaultValue={leaveHistoryFilters.dateRange}
              readOnly
            />
          </label>
        </div>
      </section>

      <section className="mt-2.5 rounded-[4px] border border-card-border bg-card pb-2">
        <div className="border-b border-card-border px-5 py-4">
          <h2 className="text-[13px] font-semibold text-[#1a1a1a]">
            All requests
          </h2>
        </div>

        <div className="overflow-x-auto px-5">
          <table className="w-full min-w-[980px] text-left">
            <thead>
              <tr className="border-b border-card-border text-[10.5px] font-semibold uppercase tracking-[0.06em] text-muted">
                <th className="py-3 pr-3 font-semibold">Request ID</th>
                <th className="py-3 pr-3 font-semibold">Type</th>
                <th className="py-3 pr-3 font-semibold">Start</th>
                <th className="py-3 pr-3 font-semibold">End</th>
                <th className="py-3 pr-3 font-semibold">Days</th>
                <th className="py-3 pr-3 font-semibold">Submitted</th>
                <th className="py-3 pr-3 font-semibold">Status</th>
                <th className="py-3 pr-3 font-semibold">Reviewer</th>
                <th className="py-3 font-semibold">Decision</th>
              </tr>
            </thead>
            <tbody>
              {leaveHistoryRows.map((row) => (
                <tr
                  key={row.id}
                  className="border-b border-card-border last:border-b-0"
                >
                  <td className="py-3 pr-3 text-[13px] font-medium text-[#1a1a1a]">
                    <Link
                      href="/employee/leave/request"
                      className="hover:underline"
                    >
                      {row.id}
                    </Link>
                  </td>
                  <td className="py-3 pr-3 text-[13px] text-[#1a1a1a]">
                    {row.type}
                  </td>
                  <td className="py-3 pr-3 text-[13px] text-[#1a1a1a]">
                    {row.start}
                  </td>
                  <td className="py-3 pr-3 text-[13px] text-[#1a1a1a]">
                    {row.end}
                  </td>
                  <td className="py-3 pr-3 text-[13px] text-[#1a1a1a]">
                    {row.days}
                  </td>
                  <td className="py-3 pr-3 text-[13px] text-[#1a1a1a]">
                    {row.submitted}
                  </td>
                  <td className="py-3 pr-3">
                    <span
                      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${leaveHistoryStatusStyles[row.status]}`}
                    >
                      {row.status}
                    </span>
                  </td>
                  <td className="py-3 pr-3 text-[13px] text-[#1a1a1a]">
                    {row.reviewer}
                  </td>
                  <td className="py-3 text-[13px] text-[#1a1a1a]">
                    {row.decision}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}
