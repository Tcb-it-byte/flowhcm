"use client";

import Link from "next/link";
import { useState } from "react";
import { HrPermissionsPanel } from "@/components/hr/HrPermissionsPanel";
import { StatusBadge } from "@/components/hr/StatusBadge";
import { PageHeader } from "@/components/super-admin/PageHeader";
import type { HrRecord } from "@/data/hr";

const tabs = [
  "Overview",
  "Employment Details",
  "Permissions",
  "Activity History",
  "Account Security",
] as const;

type Tab = (typeof tabs)[number];

function ProfileSummary({ hr }: { hr: HrRecord }) {
  const initials = `${hr.firstName[0]}${hr.lastName[0]}`.toUpperCase();

  return (
    <section className="rounded-[4px] border border-card-border bg-card px-5 py-4">
      <div className="flex items-center gap-4">
        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#1a1a1a] text-[16px] font-bold text-accent">
          {initials}
        </div>
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2.5">
            <h2 className="text-[18px] font-bold text-[#1a1a1a]">
              {hr.firstName} {hr.lastName}
            </h2>
            <StatusBadge status={hr.status} />
          </div>
          <p className="mt-1 text-[12.5px] text-muted">
            {hr.id} · {hr.department} · Last login {hr.lastLogin.toLowerCase()}
          </p>
        </div>
      </div>
    </section>
  );
}

function OverviewPanel({ hr }: { hr: HrRecord }) {
  return (
    <section className="rounded-[4px] border border-card-border bg-card p-5">
      <h2 className="text-[11px] font-bold uppercase tracking-[0.09em] text-muted">
        Overview
      </h2>
      <dl className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
        {[
          ["Email", hr.email],
          ["Phone", hr.phone],
          ["Department", hr.department],
          ["Designation", hr.designation],
          ["Joined", hr.joinedLabel],
          ["Status", hr.status],
        ].map(([label, value]) => (
          <div key={label}>
            <dt className="text-[11px] font-semibold uppercase tracking-[0.07em] text-muted">
              {label}
            </dt>
            <dd className="mt-1 text-[13px] font-medium text-[#1a1a1a]">{value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

function EmploymentPanel({ hr }: { hr: HrRecord }) {
  return (
    <section className="rounded-[4px] border border-card-border bg-card p-5">
      <h2 className="text-[11px] font-bold uppercase tracking-[0.09em] text-muted">
        Employment Details
      </h2>
      <dl className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
        {[
          ["HR Employee ID", hr.id],
          ["Department", hr.department],
          ["Designation", hr.designation],
          ["Joining Date", hr.joinedLabel],
          ["Employment Status", hr.employmentStatus],
        ].map(([label, value]) => (
          <div key={label}>
            <dt className="text-[11px] font-semibold uppercase tracking-[0.07em] text-muted">
              {label}
            </dt>
            <dd className="mt-1 text-[13px] font-medium text-[#1a1a1a]">{value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

function PlaceholderPanel({ title, body }: { title: string; body: string }) {
  return (
    <section className="rounded-[4px] border border-card-border bg-card p-5">
      <h2 className="text-[11px] font-bold uppercase tracking-[0.09em] text-muted">
        {title}
      </h2>
      <p className="mt-3 text-[13px] text-muted">{body}</p>
    </section>
  );
}

export function HrProfileView({ hr }: { hr: HrRecord }) {
  const [activeTab, setActiveTab] = useState<Tab>("Permissions");

  return (
    <>
      <PageHeader
        title={`${hr.firstName} ${hr.lastName}`}
        subtitle={
          <span>
            <Link href="/super-admin/hr" className="hover:text-[#1a1a1a]">
              HR Management
            </Link>
            {` / ${hr.id}`}
          </span>
        }
        actions={
          <>
            <button
              type="button"
              className="inline-flex h-9 items-center rounded-[4px] border border-card-border bg-card px-3.5 text-[12.5px] font-semibold text-[#1a1a1a] transition-colors hover:bg-white"
            >
              Reset password
            </button>
            <button
              type="button"
              className="inline-flex h-9 items-center rounded-[4px] border border-card-border bg-card px-3.5 text-[12.5px] font-semibold text-[#1a1a1a] transition-colors hover:bg-white"
            >
              {hr.status === "Active" ? "Deactivate" : "Activate"}
            </button>
          </>
        }
      />

      <ProfileSummary hr={hr} />

      <div className="mt-3 border-b border-card-border">
        <nav className="flex flex-wrap gap-5">
          {tabs.map((tab) => {
            const active = tab === activeTab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={`relative pb-2.5 text-[13px] transition-colors ${
                  active
                    ? "font-semibold text-[#1a1a1a]"
                    : "font-medium text-muted hover:text-[#1a1a1a]"
                }`}
              >
                {tab}
                {active ? (
                  <span className="absolute inset-x-0 -bottom-px h-[2px] bg-accent" />
                ) : null}
              </button>
            );
          })}
        </nav>
      </div>

      <div className="mt-3 pb-2">
        {activeTab === "Overview" ? <OverviewPanel hr={hr} /> : null}
        {activeTab === "Employment Details" ? <EmploymentPanel hr={hr} /> : null}
        {activeTab === "Permissions" ? <HrPermissionsPanel /> : null}
        {activeTab === "Activity History" ? (
          <PlaceholderPanel
            title="Activity History"
            body="Activity history will be wired when audit logging is connected."
          />
        ) : null}
        {activeTab === "Account Security" ? (
          <PlaceholderPanel
            title="Account Security"
            body="Password and session controls will be added with authentication."
          />
        ) : null}
      </div>
    </>
  );
}
