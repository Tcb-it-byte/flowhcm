"use client";

import Link from "next/link";
import { PageHeading } from "@/components/employee/PageHeading";
import { TopBar } from "@/components/employee/TopBar";
import { timesheetCorrection } from "@/data/employee-timesheets";

const fieldClass =
  "h-10 w-full rounded-[4px] border border-card-border bg-white px-3 text-[13px] text-[#1a1a1a] outline-none focus:border-accent";

const disabledFieldClass =
  "h-10 w-full cursor-not-allowed rounded-[4px] border border-card-border bg-[#f3f3ee] px-3 text-[13px] text-muted";

const labelClass =
  "mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.07em] text-muted";

const workflowTagStyles = {
  muted: "bg-[#ececec] text-[#616161]",
  accent: "bg-[#f3ecd0] text-[#7a6b1a]",
} as const;

export function TimesheetCorrectionView() {
  return (
    <>
      <TopBar
        page="Timesheet Correction"
        actions={
          <Link
            href="/employee/timesheets"
            className="inline-flex h-9 items-center justify-center rounded-[4px] border border-[#1a1a1a] bg-card px-3.5 text-[12.5px] font-semibold text-[#1a1a1a] transition-colors hover:bg-[#fafaf7]"
          >
            Cancel
          </Link>
        }
      />
      <PageHeading title="Timesheet Correction" />

      <div className="grid grid-cols-1 items-start gap-2.5 pb-2 lg:grid-cols-[minmax(0,1.55fr)_minmax(280px,1fr)]">
        <section className="rounded-[4px] border border-card-border bg-card px-5 py-4">
          <h2 className="text-[13px] font-semibold text-[#1a1a1a]">
            Correction request • {timesheetCorrection.titleDate}
          </h2>

          <form className="mt-4 space-y-3.5" onSubmit={(e) => e.preventDefault()}>
            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              <label className="block">
                <span className={labelClass}>Attendance date</span>
                <input
                  className={disabledFieldClass}
                  defaultValue={timesheetCorrection.attendanceDate}
                  readOnly
                />
              </label>
              <label className="block">
                <span className={labelClass}>Reason (Required)</span>
                <select
                  className={fieldClass}
                  defaultValue={timesheetCorrection.reasonOption}
                >
                  <option>Forgot to end break</option>
                  <option>Incorrect start time</option>
                  <option>Incorrect end time</option>
                  <option>Missing break</option>
                </select>
              </label>
            </div>

            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              <label className="block">
                <span className={labelClass}>Existing start time</span>
                <input
                  className={disabledFieldClass}
                  defaultValue={timesheetCorrection.existingStart}
                  readOnly
                />
              </label>
              <label className="block">
                <span className={labelClass}>Requested start time</span>
                <input
                  className={fieldClass}
                  defaultValue={timesheetCorrection.requestedStart}
                />
              </label>
            </div>

            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              <label className="block">
                <span className={labelClass}>Existing end time</span>
                <input
                  className={disabledFieldClass}
                  defaultValue={timesheetCorrection.existingEnd}
                  readOnly
                />
              </label>
              <label className="block">
                <span className={labelClass}>Requested end time</span>
                <input
                  className={fieldClass}
                  defaultValue={timesheetCorrection.requestedEnd}
                />
              </label>
            </div>

            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              <label className="block">
                <span className={labelClass}>Existing break details</span>
                <input
                  className={disabledFieldClass}
                  defaultValue={timesheetCorrection.existingBreak}
                  readOnly
                />
              </label>
              <label className="block">
                <span className={labelClass}>Requested break correction</span>
                <input
                  className={fieldClass}
                  defaultValue={timesheetCorrection.requestedBreak}
                />
              </label>
            </div>

            <label className="block">
              <span className={labelClass}>Reason (Required)</span>
              <textarea
                rows={4}
                className="w-full rounded-[4px] border border-card-border bg-white px-3 py-2.5 text-[13px] text-[#1a1a1a] outline-none focus:border-accent"
                defaultValue={timesheetCorrection.reasonDetail}
              />
            </label>

            <label className="block">
              <span className={labelClass}>Supporting evidence</span>
              <span
                className={`${fieldClass} inline-flex cursor-pointer items-center text-muted`}
              >
                Upload file (optional)
                <input type="file" className="sr-only" />
              </span>
            </label>

            <div className="flex flex-wrap gap-2.5 pt-1">
              <button
                type="submit"
                className="inline-flex h-9 items-center justify-center rounded-[4px] bg-accent px-3.5 text-[12.5px] font-semibold text-[#1a1a1a] transition-colors hover:bg-accent-hover"
              >
                Submit correction
              </button>
              <Link
                href="/employee/timesheets"
                className="inline-flex h-9 items-center justify-center rounded-[4px] border border-[#1a1a1a] bg-card px-3.5 text-[12.5px] font-semibold text-[#1a1a1a] transition-colors hover:bg-[#fafaf7]"
              >
                Cancel
              </Link>
            </div>
          </form>
        </section>

        <section className="rounded-[4px] border border-card-border bg-card px-5 py-4">
          <h2 className="text-[13px] font-semibold text-[#1a1a1a]">
            Review workflow
          </h2>

          <ol className="mt-4 space-y-0">
            {timesheetCorrection.workflow.map((step, index) => (
              <li
                key={step.label}
                className={`flex items-center justify-between gap-3 py-3 ${
                  index < timesheetCorrection.workflow.length - 1
                    ? "border-b border-card-border"
                    : ""
                }`}
              >
                <span className="text-[13px] font-medium text-[#1a1a1a]">
                  {step.label}
                </span>
                {step.tag && step.tone ? (
                  <span
                    className={`shrink-0 rounded-[3px] px-1.5 py-0.5 text-[10.5px] font-semibold leading-none ${workflowTagStyles[step.tone]}`}
                  >
                    {step.tag}
                  </span>
                ) : null}
              </li>
            ))}
          </ol>

          <p className="mt-4 border-t border-card-border pt-3 text-[11.5px] leading-relaxed text-muted">
            {timesheetCorrection.footer}
          </p>
        </section>
      </div>
    </>
  );
}
