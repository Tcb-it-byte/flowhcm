"use client";

import Link from "next/link";
import { PageHeading } from "@/components/employee/PageHeading";
import { TopBar } from "@/components/employee/TopBar";
import {
  fieldsNeedingHrApproval,
  fieldsNeedingHrApprovalNote,
  profileChangeFormDefaults,
} from "@/data/employee-profile";

const fieldClass =
  "h-10 w-full rounded-[4px] border border-card-border bg-white px-3 text-[13px] text-[#1a1a1a] outline-none focus:border-accent";

const disabledFieldClass =
  "h-10 w-full cursor-not-allowed rounded-[4px] border border-card-border bg-[#f3f3ee] px-3 text-[13px] text-muted";

const labelClass =
  "mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.07em] text-muted";

export function ProfileChangeRequestView() {
  return (
    <>
      <TopBar
        page="Profile Change"
        actions={
          <Link
            href="/employee/profile"
            className="inline-flex h-9 items-center justify-center rounded-[4px] border border-[#1a1a1a] bg-card px-3.5 text-[12.5px] font-semibold text-[#1a1a1a] transition-colors hover:bg-[#fafaf7]"
          >
            Cancel
          </Link>
        }
      />
      <PageHeading title="Profile Change Request" />

      <div className="grid grid-cols-1 items-start gap-2.5 pb-2 lg:grid-cols-[minmax(0,1.55fr)_minmax(260px,1fr)]">
        <section className="rounded-[4px] border border-card-border bg-card px-5 py-4">
          <h2 className="text-[13px] font-semibold text-[#1a1a1a]">
            Request details
          </h2>

          <form className="mt-4 space-y-3.5" onSubmit={(e) => e.preventDefault()}>
            <label className="block">
              <span className={labelClass}>Field to change *</span>
              <select
                className={fieldClass}
                defaultValue={profileChangeFormDefaults.fieldToChange}
              >
                {fieldsNeedingHrApproval.map((field) => (
                  <option key={field}>{field}</option>
                ))}
              </select>
            </label>

            <label className="block">
              <span className={labelClass}>Current value</span>
              <input
                className={disabledFieldClass}
                defaultValue={profileChangeFormDefaults.currentValue}
                readOnly
              />
            </label>

            <label className="block">
              <span className={labelClass}>New value *</span>
              <input
                className={fieldClass}
                defaultValue={profileChangeFormDefaults.newValue}
              />
            </label>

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
              <span className={labelClass}>Reason *</span>
              <textarea
                rows={4}
                className="w-full rounded-[4px] border border-card-border bg-white px-3 py-2.5 text-[13px] text-[#1a1a1a] outline-none focus:border-accent"
                defaultValue={profileChangeFormDefaults.reason}
              />
            </label>

            <div className="flex flex-wrap gap-2.5 pt-1">
              <button
                type="submit"
                className="inline-flex h-9 items-center justify-center rounded-[4px] bg-accent px-3.5 text-[12.5px] font-semibold text-[#1a1a1a] transition-colors hover:bg-accent-hover"
              >
                Submit request
              </button>
              <Link
                href="/employee/profile"
                className="inline-flex h-9 items-center justify-center rounded-[4px] border border-[#1a1a1a] bg-card px-3.5 text-[12.5px] font-semibold text-[#1a1a1a] transition-colors hover:bg-[#fafaf7]"
              >
                Cancel
              </Link>
            </div>
          </form>
        </section>

        <section className="rounded-[4px] border border-card-border bg-card px-5 py-4">
          <h2 className="text-[13px] font-semibold text-[#1a1a1a]">
            Fields that need HR approval
          </h2>
          <ul className="mt-3">
            {fieldsNeedingHrApproval.map((field, index) => (
              <li
                key={field}
                className={`py-2.5 text-[13px] text-[#1a1a1a] ${
                  index < fieldsNeedingHrApproval.length - 1
                    ? "border-b border-card-border"
                    : ""
                }`}
              >
                {field}
              </li>
            ))}
          </ul>
          <p className="mt-3 border-t border-card-border pt-3 text-[11.5px] leading-relaxed text-muted">
            {fieldsNeedingHrApprovalNote}
          </p>
        </section>
      </div>
    </>
  );
}
