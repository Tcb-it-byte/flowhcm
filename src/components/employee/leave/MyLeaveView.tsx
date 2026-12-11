"use client";

import Link from "next/link";
import { PageHeading } from "@/components/employee/PageHeading";
import { TopBar } from "@/components/employee/TopBar";
import {
  employeeLeaveBalances,
  employeeLeaveFormDefaults,
  employeeLeaveHistory,
  employeeLeaveStatusStyles,
} from "@/data/employee-leave";

const fieldClass =
  "h-10 w-full rounded-[4px] border border-card-border bg-white px-3 text-[13px] text-[#1a1a1a] outline-none focus:border-accent";

const labelClass =
  "mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.07em] text-muted";

export function MyLeaveView() {
  return (
    <>
      <TopBar page="My Leave" />
      <PageHeading
        title="My Leave"
        actions={
          <Link
            href="/employee/leave/apply"
            className="inline-flex h-9 items-center justify-center rounded-[4px] bg-accent px-3.5 text-[12.5px] font-semibold text-[#1a1a1a] transition-colors hover:bg-accent-hover"
          >
            Apply for leave
          </Link>
        }
      />

      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 xl:grid-cols-4">
        {employeeLeaveBalances.map((item) => (
          <div
            key={item.label}
            className="rounded-[4px] border border-card-border bg-card px-4 py-3.5"
          >
            <p className="text-[12.5px] font-medium text-muted">{item.label}</p>
            <p className="mt-2 text-[22px] font-bold leading-none tracking-tight text-[#1a1a1a]">
              {item.value}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-2.5 grid grid-cols-1 items-start gap-2.5 pb-2 lg:grid-cols-[minmax(0,1.15fr)_minmax(320px,1fr)]">
        <section
          id="apply-leave"
          className="rounded-[4px] border border-card-border bg-card px-5 py-4"
        >
          <h2 className="text-[13px] font-semibold text-[#1a1a1a]">
            Apply for leave
          </h2>

          <form className="mt-4 space-y-3.5" onSubmit={(e) => e.preventDefault()}>
            <label className="block">
              <span className={labelClass}>Leave type</span>
              <select
                className={fieldClass}
                defaultValue={employeeLeaveFormDefaults.leaveType}
              >
                <option>Annual leave</option>
                <option>Sick leave</option>
                <option>Personal leave</option>
                <option>Unpaid leave</option>
              </select>
            </label>

            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              <label className="block">
                <span className={labelClass}>Start date</span>
                <input
                  className={fieldClass}
                  defaultValue={employeeLeaveFormDefaults.startDate}
                />
              </label>
              <label className="block">
                <span className={labelClass}>End date</span>
                <input
                  className={fieldClass}
                  defaultValue={employeeLeaveFormDefaults.endDate}
                />
              </label>
            </div>

            <label className="block">
              <span className={labelClass}>Duration</span>
              <select
                className={fieldClass}
                defaultValue={employeeLeaveFormDefaults.duration}
              >
                <option>Full day</option>
                <option>First half</option>
                <option>Second half</option>
              </select>
            </label>

            <label className="block">
              <span className={labelClass}>Reason</span>
              <textarea
                rows={4}
                className="w-full rounded-[4px] border border-card-border bg-white px-3 py-2.5 text-[13px] text-[#1a1a1a] outline-none focus:border-accent"
                defaultValue={employeeLeaveFormDefaults.reason}
              />
            </label>

            <button
              type="submit"
              className="inline-flex h-9 items-center justify-center rounded-[4px] bg-accent px-3.5 text-[12.5px] font-semibold text-[#1a1a1a] transition-colors hover:bg-accent-hover"
            >
              Submit application
            </button>
          </form>
        </section>

        <section className="rounded-[4px] border border-card-border bg-card">
          <div className="flex items-center justify-between gap-3 border-b border-card-border px-5 py-4">
            <h2 className="text-[13px] font-semibold text-[#1a1a1a]">
              Leave history
            </h2>
            <div className="flex items-center gap-3">
              <Link
                href="/employee/leave/calendar"
                className="text-[11.5px] font-semibold text-muted transition-colors hover:text-[#1a1a1a]"
              >
                Calendar
              </Link>
              <Link
                href="/employee/leave/history"
                className="text-[11.5px] font-semibold text-muted transition-colors hover:text-[#1a1a1a]"
              >
                View all
              </Link>
            </div>
          </div>

          <div className="overflow-x-auto px-5">
            <table className="w-full min-w-[420px] text-left">
              <thead>
                <tr className="border-b border-card-border text-[10.5px] font-semibold uppercase tracking-[0.06em] text-muted">
                  <th className="py-3 pr-3 font-semibold">ID</th>
                  <th className="py-3 pr-3 font-semibold">Type</th>
                  <th className="py-3 pr-3 font-semibold">Dates</th>
                  <th className="py-3 pr-3 font-semibold">Days</th>
                  <th className="py-3 font-semibold">Status</th>
                </tr>
              </thead>
              <tbody>
                {employeeLeaveHistory.map((row) => (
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
                      {row.dates}
                    </td>
                    <td className="py-3 pr-3 text-[13px] text-[#1a1a1a]">
                      {row.days}
                    </td>
                    <td className="py-3">
                      <span
                        className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${employeeLeaveStatusStyles[row.status]}`}
                      >
                        {row.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="border-t border-card-border px-5 py-4">
            <Link
              href="/employee/leave/dialogs"
              className="inline-flex h-9 items-center justify-center rounded-[4px] border border-[#1a1a1a] bg-card px-3.5 text-[12.5px] font-semibold text-[#1a1a1a] transition-colors hover:bg-[#fafaf7]"
            >
              Cancel pending request
            </Link>
          </div>
        </section>
      </div>
    </>
  );
}
