"use client";

import Link from "next/link";
import { PageHeading } from "@/components/employee/PageHeading";
import { TopBar } from "@/components/employee/TopBar";
import {
  applyLeaveBalancePreview,
  applyLeaveDefaults,
  applyLeaveNote,
} from "@/data/employee-apply-leave";

const fieldClass =
  "h-10 w-full rounded-[4px] border border-card-border bg-white px-3 text-[13px] text-[#1a1a1a] outline-none focus:border-accent";

const labelClass =
  "mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.07em] text-muted";

export function ApplyLeaveView() {
  return (
    <>
      <TopBar
        page="Apply for Leave"
        actions={
          <Link
            href="/employee/leave"
            className="inline-flex h-9 items-center justify-center rounded-[4px] border border-[#1a1a1a] bg-card px-3.5 text-[12.5px] font-semibold text-[#1a1a1a] transition-colors hover:bg-[#fafaf7]"
          >
            Cancel
          </Link>
        }
      />
      <PageHeading title="Apply for Leave" />

      <div className="grid grid-cols-1 items-start gap-2.5 pb-2 lg:grid-cols-[minmax(0,1.55fr)_minmax(260px,1fr)]">
        <section className="rounded-[4px] border border-card-border bg-card px-5 py-4">
          <h2 className="text-[13px] font-semibold text-[#1a1a1a]">
            Leave application
          </h2>

          <form className="mt-4 space-y-3.5" onSubmit={(e) => e.preventDefault()}>
            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              <label className="block">
                <span className={labelClass}>Leave type *</span>
                <select
                  className={fieldClass}
                  defaultValue={applyLeaveDefaults.leaveType}
                >
                  <option>Annual leave</option>
                  <option>Sick leave</option>
                  <option>Personal leave</option>
                  <option>Unpaid leave</option>
                </select>
              </label>
              <label className="block">
                <span className={labelClass}>Duration *</span>
                <select
                  className={fieldClass}
                  defaultValue={applyLeaveDefaults.duration}
                >
                  <option>Full day</option>
                  <option>First half</option>
                  <option>Second half</option>
                </select>
              </label>
              <label className="block">
                <span className={labelClass}>Start date *</span>
                <input
                  className={fieldClass}
                  defaultValue={applyLeaveDefaults.startDate}
                />
              </label>
              <label className="block">
                <span className={labelClass}>End date *</span>
                <input
                  className={fieldClass}
                  defaultValue={applyLeaveDefaults.endDate}
                />
              </label>
            </div>

            <label className="block">
              <span className={labelClass}>Reason *</span>
              <textarea
                rows={4}
                className="w-full rounded-[4px] border border-card-border bg-white px-3 py-2.5 text-[13px] text-[#1a1a1a] outline-none focus:border-accent"
                defaultValue={applyLeaveDefaults.reason}
              />
            </label>

            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              <label className="block">
                <span className={labelClass}>Supporting document</span>
                <span
                  className={`${fieldClass} inline-flex cursor-pointer items-center text-muted`}
                >
                  Upload file (optional)
                  <input type="file" className="sr-only" />
                </span>
              </label>
              <label className="block">
                <span className={labelClass}>Emergency contact</span>
                <input
                  className={fieldClass}
                  defaultValue={applyLeaveDefaults.emergencyContact}
                />
              </label>
            </div>

            <div className="flex flex-wrap gap-2.5 pt-1">
              <button
                type="submit"
                className="inline-flex h-9 items-center justify-center rounded-[4px] bg-accent px-3.5 text-[12.5px] font-semibold text-[#1a1a1a] transition-colors hover:bg-accent-hover"
              >
                Submit application
              </button>
              <Link
                href="/employee/leave"
                className="inline-flex h-9 items-center justify-center rounded-[4px] border border-[#1a1a1a] bg-card px-3.5 text-[12.5px] font-semibold text-[#1a1a1a] transition-colors hover:bg-[#fafaf7]"
              >
                Cancel
              </Link>
            </div>
          </form>
        </section>

        <section className="rounded-[4px] border border-card-border bg-card px-5 py-4">
          <h2 className="text-[13px] font-semibold text-[#1a1a1a]">
            Balance preview
          </h2>
          <ul className="mt-3">
            {applyLeaveBalancePreview.map((row, index) => (
              <li
                key={row.label}
                className={`flex items-center justify-between gap-3 py-2.5 text-[12.5px] ${
                  index < applyLeaveBalancePreview.length - 1
                    ? "border-b border-card-border"
                    : ""
                }`}
              >
                <span className="text-muted">{row.label}</span>
                <span
                  className={
                    row.emphasize
                      ? "font-bold text-[#1a1a1a]"
                      : "font-semibold text-[#1a1a1a]"
                  }
                >
                  {row.value}
                </span>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-[11.5px] leading-relaxed text-muted">
            {applyLeaveNote}
          </p>
        </section>
      </div>
    </>
  );
}
