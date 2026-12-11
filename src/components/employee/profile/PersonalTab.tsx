import Link from "next/link";
import { employeeProfilePersonal } from "@/data/employee-profile";

const fieldClass =
  "h-10 w-full rounded-[4px] border border-card-border bg-[#fafaf7] px-3 text-[13px] text-[#1a1a1a]";

const labelClass =
  "mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.07em] text-muted";

export function PersonalTab() {
  const profile = employeeProfilePersonal;

  return (
    <div className="grid grid-cols-1 items-start gap-2.5 lg:grid-cols-[minmax(0,1.55fr)_minmax(260px,1fr)]">
      <section className="rounded-[4px] border border-card-border bg-card px-5 py-4">
        <h2 className="text-[13px] font-semibold text-[#1a1a1a]">
          Personal information
        </h2>

        <div className="mt-4 space-y-3.5">
          <label className="block">
            <span className={labelClass}>Full name</span>
            <div className={fieldClass}>{profile.fullName}</div>
          </label>
          <label className="block">
            <span className={labelClass}>Date of birth</span>
            <div className={fieldClass}>{profile.dateOfBirth}</div>
          </label>
          <label className="block">
            <span className={labelClass}>Phone number</span>
            <div className={fieldClass}>{profile.phone}</div>
          </label>
          <label className="block">
            <span className={labelClass}>Personal email</span>
            <div className={fieldClass}>{profile.personalEmail}</div>
          </label>
          <label className="block">
            <span className={labelClass}>Address</span>
            <div className={fieldClass}>{profile.address}</div>
          </label>
          <label className="block">
            <span className={labelClass}>Emergency contact</span>
            <div className={fieldClass}>{profile.emergencyContact}</div>
          </label>
        </div>

        <p className="mt-4 text-[11.5px] text-muted">{profile.footer}</p>
      </section>

      <section className="rounded-[4px] border border-card-border bg-card px-5 py-4">
        <h2 className="text-[13px] font-semibold text-[#1a1a1a]">
          Profile photo
        </h2>
        <div className="mt-4 flex flex-col items-start gap-4">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#111] text-[16px] font-semibold text-white">
            {profile.initials}
          </div>
          <Link
            href="/employee/profile/change"
            className="inline-flex h-9 items-center justify-center rounded-[4px] border border-[#1a1a1a] bg-card px-3.5 text-[12.5px] font-semibold text-[#1a1a1a] transition-colors hover:bg-[#fafaf7]"
          >
            Request photo change
          </Link>
        </div>
      </section>
    </div>
  );
}
