import Link from "next/link";
import { ReactNode } from "react";
import { PageHeading } from "@/components/employee/PageHeading";
import { TopBar } from "@/components/employee/TopBar";
import {
  employeeProfilePersonal,
  employeeProfileTabs,
  type ProfileTabId,
} from "@/data/employee-profile";

type ProfileShellProps = {
  activeTab: ProfileTabId;
  children: ReactNode;
  showRequestChange?: boolean;
};

export function ProfileShell({
  activeTab,
  children,
  showRequestChange = true,
}: ProfileShellProps) {
  const profile = employeeProfilePersonal;

  return (
    <>
      <TopBar page="My Profile" />
      <PageHeading
        title="My Profile"
        actions={
          showRequestChange ? (
            <>
              <Link
                href="/employee/profile/edit"
                className="inline-flex h-9 items-center justify-center rounded-[4px] border border-[#1a1a1a] bg-card px-3.5 text-[12.5px] font-semibold text-[#1a1a1a] transition-colors hover:bg-[#fafaf7]"
              >
                Edit profile
              </Link>
              <Link
                href="/employee/profile/change"
                className="inline-flex h-9 items-center justify-center rounded-[4px] bg-accent px-3.5 text-[12.5px] font-semibold text-[#1a1a1a] transition-colors hover:bg-accent-hover"
              >
                Request a change
              </Link>
            </>
          ) : undefined
        }
      />

      <section className="rounded-[4px] border border-card-border bg-card px-5 py-4">
        <div className="flex items-center gap-4">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#111] text-[15px] font-semibold text-white">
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

      <div className="mt-2.5 flex flex-wrap gap-2">
        {employeeProfileTabs.map((tab) => {
          const active = tab.id === activeTab;
          return (
            <Link
              key={tab.id}
              href={tab.href}
              className={`inline-flex h-8 items-center rounded-full px-3 text-[12px] font-semibold transition-colors ${
                active
                  ? "bg-[#e8f5e9] text-[#2e7d32]"
                  : "bg-[#ececec] text-[#616161] hover:bg-[#e4e4e0]"
              }`}
            >
              {tab.label}
            </Link>
          );
        })}
      </div>

      <div className="mt-2.5 pb-2">{children}</div>
    </>
  );
}
