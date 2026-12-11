"use client";

import Link from "next/link";
import { PageHeading } from "@/components/employee/PageHeading";
import { TopBar } from "@/components/employee/TopBar";
import {
  newSupportRequestDefaults,
  supportCategories,
} from "@/data/employee-support";

const fieldClass =
  "h-10 w-full rounded-[4px] border border-card-border bg-white px-3 text-[13px] text-[#1a1a1a] outline-none focus:border-accent";

const labelClass =
  "mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.07em] text-muted";

export function NewSupportRequestView() {
  return (
    <>
      <TopBar page="New Support Request" />
      <PageHeading
        title="New Support Request"
        actions={
          <Link
            href="/employee/support"
            className="inline-flex h-9 items-center justify-center rounded-[4px] border border-[#1a1a1a] bg-card px-3.5 text-[12.5px] font-semibold text-[#1a1a1a] transition-colors hover:bg-[#fafaf7]"
          >
            Cancel
          </Link>
        }
      />

      <div className="grid grid-cols-1 items-start gap-2.5 pb-2 lg:grid-cols-[minmax(0,1.55fr)_minmax(260px,1fr)]">
        <section className="rounded-[4px] border border-card-border bg-card px-5 py-4">
          <h2 className="text-[13px] font-semibold text-[#1a1a1a]">
            Request details
          </h2>

          <form className="mt-4 space-y-3.5" onSubmit={(e) => e.preventDefault()}>
            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              <label className="block">
                <span className={labelClass}>Category *</span>
                <select
                  className={fieldClass}
                  defaultValue={newSupportRequestDefaults.category}
                >
                  <option>Break-time issue</option>
                  <option>Attendance issue</option>
                  <option>GHL synchronization</option>
                  <option>Timesheet issue</option>
                  <option>Leave issue</option>
                  <option>Payroll issue</option>
                  <option>Profile issue</option>
                  <option>Document issue</option>
                  <option>Account / login</option>
                  <option>General HR query</option>
                </select>
              </label>
              <label className="block">
                <span className={labelClass}>Related record</span>
                <select
                  className={fieldClass}
                  defaultValue={newSupportRequestDefaults.relatedRecord}
                >
                  <option>Attendance - 08 Dec</option>
                  <option>Attendance - 09 Dec</option>
                  <option>Payslip - Nov 2026</option>
                  <option>Leave - LV-031</option>
                  <option>None</option>
                </select>
              </label>
            </div>

            <label className="block">
              <span className={labelClass}>Subject *</span>
              <input
                className={fieldClass}
                defaultValue={newSupportRequestDefaults.subject}
              />
            </label>

            <label className="block">
              <span className={labelClass}>Description *</span>
              <textarea
                rows={4}
                className="w-full rounded-[4px] border border-card-border bg-white px-3 py-2.5 text-[13px] text-[#1a1a1a] outline-none focus:border-accent"
                defaultValue={newSupportRequestDefaults.description}
              />
            </label>

            <label className="block">
              <span className={labelClass}>Attachment</span>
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
                Submit request
              </button>
              <Link
                href="/employee/support"
                className="inline-flex h-9 items-center justify-center rounded-[4px] border border-[#1a1a1a] bg-card px-3.5 text-[12.5px] font-semibold text-[#1a1a1a] transition-colors hover:bg-[#fafaf7]"
              >
                Cancel
              </Link>
            </div>
          </form>
        </section>

        <section className="rounded-[4px] border border-card-border bg-card px-5 py-4">
          <h2 className="text-[13px] font-semibold text-[#1a1a1a]">
            Categories
          </h2>
          <ul className="mt-3">
            {supportCategories.map((category, index) => (
              <li
                key={category}
                className={`py-2.5 text-[13px] text-[#1a1a1a] ${
                  index < supportCategories.length - 1
                    ? "border-b border-card-border"
                    : ""
                }`}
              >
                {category}
              </li>
            ))}
          </ul>
        </section>
      </div>
    </>
  );
}
