"use client";

import Link from "next/link";
import { PageHeading } from "@/components/employee/PageHeading";
import { TopBar } from "@/components/employee/TopBar";
import { employeeAccountProfile } from "@/data/employee-account";

const fieldClass =
  "h-10 w-full rounded-[4px] border border-card-border bg-white px-3 text-[13px] text-[#1a1a1a] outline-none focus:border-accent";

const labelClass =
  "mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.07em] text-muted";

export function AccountSecurityView() {
  return (
    <>
      <TopBar page="Account & Security" />
      <PageHeading title="Account & Security" />

      <div className="grid grid-cols-1 items-start gap-2.5 pb-2 lg:grid-cols-2">
        <section className="rounded-[4px] border border-card-border bg-card px-5 py-4">
          <h2 className="text-[13px] font-semibold text-[#1a1a1a]">
            Account profile
          </h2>
          <ul className="mt-3">
            <li className="flex items-center justify-between gap-3 border-b border-card-border py-3 text-[12.5px]">
              <span className="text-muted">Account email</span>
              <span className="font-semibold text-[#1a1a1a]">
                {employeeAccountProfile.email}
              </span>
            </li>
            <li className="flex items-center justify-between gap-3 border-b border-card-border py-3 text-[12.5px]">
              <span className="text-muted">Username</span>
              <span className="font-semibold text-[#1a1a1a]">
                {employeeAccountProfile.username}
              </span>
            </li>
            <li className="flex items-center justify-between gap-3 border-b border-card-border py-3 text-[12.5px]">
              <span className="text-muted">Account status</span>
              <span className="inline-flex items-center rounded-full bg-[#e8f5e9] px-2.5 py-0.5 text-[11px] font-semibold text-[#2e7d32]">
                {employeeAccountProfile.status}
              </span>
            </li>
            <li className="flex items-center justify-between gap-3 py-3 text-[12.5px]">
              <span className="text-muted">Last login</span>
              <Link
                href="/employee/account/login-history"
                className="font-semibold text-[#1a1a1a] underline-offset-2 hover:underline"
              >
                {employeeAccountProfile.lastLogin}
              </Link>
            </li>
          </ul>
          <div className="mt-1 flex flex-wrap gap-x-4 gap-y-1 border-t border-card-border pt-3 text-[12px]">
            <Link
              href="/employee/account/sessions"
              className="font-semibold text-accent hover:text-accent-hover"
            >
              Active sessions
            </Link>
            <Link
              href="/employee/account/login-history"
              className="font-semibold text-accent hover:text-accent-hover"
            >
              Login history
            </Link>
          </div>
        </section>

        <section className="rounded-[4px] border border-card-border bg-card px-5 py-4">
          <h2 className="text-[13px] font-semibold text-[#1a1a1a]">
            Change password
          </h2>

          <form className="mt-4 space-y-3.5" onSubmit={(e) => e.preventDefault()}>
            <label className="block">
              <span className={labelClass}>Current password</span>
              <input
                type="password"
                className={fieldClass}
                defaultValue="••••••••••"
                autoComplete="current-password"
              />
            </label>

            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              <label className="block">
                <span className={labelClass}>New password</span>
                <input
                  type="password"
                  className={fieldClass}
                  defaultValue="••••••••••"
                  autoComplete="new-password"
                />
              </label>
              <label className="block">
                <span className={labelClass}>Confirm password</span>
                <input
                  type="password"
                  className={fieldClass}
                  defaultValue="••••••••••"
                  autoComplete="new-password"
                />
              </label>
            </div>

            <p className="text-[11.5px] leading-relaxed text-muted">
              Use a long, unique password with letters, numbers and symbols. MFA
              appears here if enabled by company policy.
            </p>

            <button
              type="submit"
              className="inline-flex h-9 items-center justify-center rounded-[4px] bg-accent px-3.5 text-[12.5px] font-semibold text-[#1a1a1a] transition-colors hover:bg-accent-hover"
            >
              Update password
            </button>
          </form>
        </section>
      </div>
    </>
  );
}
