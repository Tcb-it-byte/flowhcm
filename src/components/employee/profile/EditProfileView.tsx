"use client";

import Link from "next/link";
import { PageHeading } from "@/components/employee/PageHeading";
import { TopBar } from "@/components/employee/TopBar";
import {
  editProfileDefaults,
  editProfileReadOnly,
} from "@/data/employee-edit-profile";
import { employeeProfilePersonal } from "@/data/employee-profile";

const fieldClass =
  "h-10 w-full rounded-[4px] border border-card-border bg-white px-3 text-[13px] text-[#1a1a1a] outline-none focus:border-accent";

const labelClass =
  "mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.07em] text-muted";

export function EditProfileView() {
  const profile = employeeProfilePersonal;

  return (
    <>
      <TopBar
        page="Edit Profile"
        actions={
          <Link
            href="/employee/profile"
            className="inline-flex h-9 items-center justify-center rounded-[4px] border border-[#1a1a1a] bg-card px-3.5 text-[12.5px] font-semibold text-[#1a1a1a] transition-colors hover:bg-[#fafaf7]"
          >
            Cancel
          </Link>
        }
      />
      <PageHeading title="Edit Profile" />

      <section className="rounded-[4px] border border-card-border bg-card px-5 py-4">
        <div className="flex items-center gap-4">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#111] text-[15px] font-semibold text-accent">
            {profile.initials}
          </div>
          <div>
            <p className="text-[16px] font-bold text-[#1a1a1a]">
              {profile.fullName}
            </p>
            <p className="mt-1 text-[12.5px] text-muted">
              {profile.employeeNo} · {profile.designation} · {profile.department}
            </p>
          </div>
        </div>
      </section>

      <div className="mt-2.5 grid grid-cols-1 items-start gap-2.5 pb-2 lg:grid-cols-[minmax(0,1.55fr)_minmax(260px,1fr)]">
        <section className="rounded-[4px] border border-card-border bg-card px-5 py-4">
          <h2 className="text-[13px] font-semibold text-[#1a1a1a]">
            Changes sent to HR for approval
          </h2>

          <form className="mt-4 space-y-3.5" onSubmit={(e) => e.preventDefault()}>
            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              <label className="block">
                <span className={labelClass}>Phone number</span>
                <input
                  className={fieldClass}
                  defaultValue={editProfileDefaults.phone}
                />
              </label>
              <label className="block">
                <span className={labelClass}>Personal email</span>
                <input
                  type="email"
                  className={fieldClass}
                  defaultValue={editProfileDefaults.personalEmail}
                />
              </label>
            </div>

            <label className="block">
              <span className={labelClass}>Address</span>
              <input
                className={fieldClass}
                defaultValue={editProfileDefaults.address}
              />
            </label>

            <label className="block">
              <span className={labelClass}>Emergency contact</span>
              <input
                className={fieldClass}
                defaultValue={editProfileDefaults.emergencyContact}
              />
            </label>

            <label className="block">
              <span className={labelClass}>Profile photo</span>
              <span
                className={`${fieldClass} inline-flex cursor-pointer items-center text-muted`}
              >
                {editProfileDefaults.photoLabel}
                <input type="file" accept="image/*" className="sr-only" />
              </span>
            </label>

            <div className="flex flex-wrap gap-2.5 pt-1">
              <button
                type="submit"
                className="inline-flex h-9 items-center justify-center rounded-[4px] bg-accent px-3.5 text-[12.5px] font-semibold text-[#1a1a1a] transition-colors hover:bg-accent-hover"
              >
                Submit for approval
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
          <h2 className="text-[13px] font-semibold text-[#1a1a1a]">Read-only</h2>
          <ul className="mt-3">
            {editProfileReadOnly.map((row, index) => (
              <li
                key={row.label}
                className={`py-3 text-[12.5px] ${
                  index < editProfileReadOnly.length - 1
                    ? "border-b border-card-border"
                    : ""
                }`}
              >
                <p className="text-muted">{row.label}</p>
                <p className="mt-1 font-semibold text-[#1a1a1a]">{row.value}</p>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </>
  );
}
