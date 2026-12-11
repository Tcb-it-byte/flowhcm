"use client";

import Link from "next/link";
import { useState } from "react";
import {
  EmployeeDetailHeader,
  EmployeeDetailTabs,
  EmployeeProfileCard,
} from "@/components/hr-portal/EmployeeDetailChrome";
import {
  ActivityHistoryTab,
  AttendanceTab,
  DocumentsTab,
  LeaveTab,
  PayrollTab,
  RequestsTab,
} from "@/components/hr-portal/EmployeeDetailTabsContent";
import { ReadonlyField } from "@/components/hr-portal/ReadonlyField";
import { TopBar } from "@/components/hr-portal/TopBar";
import { hrEmployeeDetail } from "@/data/hr-portal";

type Tab = (typeof hrEmployeeDetail.tabs)[number];

function OverviewTab() {
  const employee = hrEmployeeDetail;

  return (
    <div className="mt-3 grid grid-cols-1 gap-2.5 md:grid-cols-2 xl:grid-cols-3">
      <section className="rounded-[4px] border border-card-border bg-card p-4">
        <h3 className="text-[13px] font-semibold text-[#1a1a1a]">
          Employment summary
        </h3>
        <dl className="mt-3 space-y-2.5">
          {(
            [
              ["Joining date", employee.employment.joiningDate],
              ["Employment type", employee.employment.employmentType],
              ["Reporting manager", employee.employment.reportingManager],
              ["Assigned shift", employee.employment.assignedShift],
              ["Work location", employee.employment.workLocation],
            ] as const
          ).map(([label, value]) => (
            <div
              key={label}
              className="flex items-start justify-between gap-3 text-[12.5px]"
            >
              <dt className="text-muted">{label}</dt>
              <dd className="text-right font-medium text-[#1a1a1a]">{value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="rounded-[4px] border border-card-border bg-card p-4">
        <h3 className="text-[13px] font-semibold text-[#1a1a1a]">Today</h3>
        <dl className="mt-3 space-y-2.5">
          <div className="flex items-center justify-between gap-3 text-[12.5px]">
            <dt className="text-muted">Status</dt>
            <dd>
              <span className="inline-flex items-center rounded-[3px] bg-[#e8f5e9] px-1.5 py-0.5 text-[10.5px] font-semibold leading-none text-[#2e7d32]">
                {employee.today.status}
              </span>
            </dd>
          </div>
          <div className="flex items-center justify-between gap-3 text-[12.5px]">
            <dt className="text-muted">Started</dt>
            <dd className="font-medium text-[#1a1a1a]">{employee.today.started}</dd>
          </div>
          <div className="flex items-center justify-between gap-3 text-[12.5px]">
            <dt className="text-muted">Tracking</dt>
            <dd>
              <span className="inline-flex items-center rounded-[3px] bg-[#e8f5e9] px-1.5 py-0.5 text-[10.5px] font-semibold leading-none text-[#2e7d32]">
                {employee.today.tracking}
              </span>
            </dd>
          </div>
          <div className="flex items-center justify-between gap-3 text-[12.5px]">
            <dt className="text-muted">Net time</dt>
            <dd className="font-medium text-[#1a1a1a]">{employee.today.netTime}</dd>
          </div>
        </dl>
      </section>

      <section className="rounded-[4px] border border-card-border bg-card p-4">
        <h3 className="text-[13px] font-semibold text-[#1a1a1a]">Leave balance</h3>
        <dl className="mt-3 space-y-2.5">
          {employee.leaveBalance.map((row) => (
            <div
              key={row.label}
              className="flex items-center justify-between gap-3 text-[12.5px]"
            >
              <dt className="text-muted">{row.label}</dt>
              <dd className="font-medium text-[#1a1a1a]">{row.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="rounded-[4px] border border-card-border bg-card p-4">
        <h3 className="text-[13px] font-semibold text-[#1a1a1a]">
          Needs attention
        </h3>
        <ul className="mt-3 space-y-2.5">
          {employee.needsAttention.map((item) => (
            <li
              key={item.label}
              className="flex items-center justify-between gap-3 text-[12.5px]"
            >
              <span className="font-medium text-[#1a1a1a]">{item.label}</span>
              {item.action && item.href ? (
                <Link
                  href={item.href}
                  className="inline-flex h-7 items-center rounded-[4px] border border-card-border bg-white px-2.5 text-[11.5px] font-semibold text-[#1a1a1a] hover:bg-[#fafaf7]"
                >
                  {item.action}
                </Link>
              ) : item.badge ? (
                <span className="inline-flex items-center rounded-[3px] bg-[#fff4d6] px-1.5 py-0.5 text-[10.5px] font-semibold leading-none text-[#8a6a00]">
                  {item.badge}
                </span>
              ) : null}
            </li>
          ))}
        </ul>
      </section>

      <section className="rounded-[4px] border border-card-border bg-card p-4">
        <h3 className="text-[13px] font-semibold text-[#1a1a1a]">
          Payroll snapshot
        </h3>
        <p className="mt-3 text-[12.5px] leading-relaxed text-muted">
          {employee.payrollNote}
        </p>
      </section>

      <section className="rounded-[4px] border border-card-border bg-card p-4">
        <h3 className="text-[13px] font-semibold text-[#1a1a1a]">
          Recent activity
        </h3>
        <ul className="mt-3 space-y-2.5">
          {employee.recentActivity.map((item) => (
            <li
              key={item.text}
              className="flex items-start justify-between gap-3 text-[12.5px]"
            >
              <span className="font-medium text-[#1a1a1a]">{item.text}</span>
              <span className="shrink-0 text-muted-light">{item.time}</span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

function PersonalInformationTab() {
  const { personal, emergencyContact } = hrEmployeeDetail;

  return (
    <div className="mt-3 space-y-2.5">
      <section className="rounded-[4px] border border-card-border bg-card p-4">
        <h3 className="text-[13px] font-semibold text-[#1a1a1a]">
          Personal information
        </h3>
        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
          <ReadonlyField label="Full name" value={personal.fullName} />
          <ReadonlyField label="Date of birth" value={personal.dateOfBirth} />
          <ReadonlyField
            label="Gender (if collected)"
            value={personal.gender}
          />
          <ReadonlyField label="Phone number" value={personal.phone} />
          <ReadonlyField label="Personal email" value={personal.personalEmail} />
          <ReadonlyField label="Address" value={personal.address} />
        </div>
      </section>

      <section className="rounded-[4px] border border-card-border bg-card p-4">
        <h3 className="text-[13px] font-semibold text-[#1a1a1a]">
          Emergency contact
        </h3>
        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
          <ReadonlyField label="Contact name" value={emergencyContact.name} />
          <ReadonlyField
            label="Relationship"
            value={emergencyContact.relationship}
          />
          <ReadonlyField
            label="Contact number"
            value={emergencyContact.number}
          />
        </div>
        <p className="mt-3 text-[11.5px] text-muted">
          Edits are recorded in activity history.
        </p>
      </section>
    </div>
  );
}

function EmploymentTab() {
  const { employment, employmentHistory } = hrEmployeeDetail;

  return (
    <div className="mt-3 space-y-2.5">
      <section className="rounded-[4px] border border-card-border bg-card p-4">
        <h3 className="text-[13px] font-semibold text-[#1a1a1a]">Employment</h3>
        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
          <ReadonlyField label="Employee ID" value={employment.employeeId} />
          <ReadonlyField label="Designation" value={employment.designation} />
          <ReadonlyField label="Department" value={employment.department} />
          <ReadonlyField
            label="Reporting manager"
            value={employment.reportingManager}
          />
          <ReadonlyField label="Joining date" value={employment.joiningDate} />
          <ReadonlyField
            label="Employment type"
            value={employment.employmentType}
          />
          <ReadonlyField
            label="Employment status"
            value={employment.employmentStatus}
          />
          <ReadonlyField
            label="Probation end date"
            value={employment.probationEndDate}
          />
          <ReadonlyField
            label="Assigned shift"
            value={employment.assignedShift}
          />
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          {[
            "Update department",
            "Update designation",
            "Change reporting manager",
            "Update shift",
          ].map((label) => (
            <button
              key={label}
              type="button"
              className="inline-flex h-9 items-center rounded-[4px] border border-card-border bg-white px-3.5 text-[12.5px] font-semibold text-[#1a1a1a] transition-colors hover:bg-[#fafaf7]"
            >
              {label}
            </button>
          ))}
        </div>
      </section>

      <section className="overflow-hidden rounded-[4px] border border-card-border bg-card">
        <div className="border-b border-card-border px-4 py-3">
          <h3 className="text-[13px] font-semibold text-[#1a1a1a]">
            Employment history
          </h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] border-collapse text-left">
            <thead>
              <tr className="border-b border-card-border">
                {["Date", "Change", "From", "To", "By"].map((col) => (
                  <th
                    key={col}
                    className="px-4 py-3 text-[10.5px] font-semibold uppercase tracking-[0.08em] text-muted"
                  >
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {employmentHistory.map((row) => (
                <tr
                  key={`${row.date}-${row.change}`}
                  className="border-b border-card-border/80 last:border-b-0"
                >
                  <td className="px-4 py-3.5 text-[13px] text-[#1a1a1a]">
                    {row.date}
                  </td>
                  <td className="px-4 py-3.5 text-[13px] font-medium text-[#1a1a1a]">
                    {row.change}
                  </td>
                  <td className="px-4 py-3.5 text-[13px] text-[#1a1a1a]">
                    {row.from}
                  </td>
                  <td className="px-4 py-3.5 text-[13px] text-[#1a1a1a]">
                    {row.to}
                  </td>
                  <td className="px-4 py-3.5 text-[13px] text-[#1a1a1a]">
                    {row.by}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

export function EmployeeDetailView({
  initialTab = "Overview",
}: {
  initialTab?: Tab;
}) {
  const [tab, setTab] = useState<Tab>(initialTab);

  return (
    <>
      <TopBar />
      <EmployeeDetailHeader tab={tab} />
      <EmployeeProfileCard />
      <EmployeeDetailTabs tab={tab} onChange={setTab} />

      {tab === "Overview" ? (
        <OverviewTab />
      ) : tab === "Personal Information" ? (
        <PersonalInformationTab />
      ) : tab === "Employment" ? (
        <EmploymentTab />
      ) : tab === "Attendance" ? (
        <AttendanceTab />
      ) : tab === "Leave" ? (
        <LeaveTab />
      ) : tab === "Payroll" ? (
        <PayrollTab />
      ) : tab === "Documents" ? (
        <DocumentsTab />
      ) : tab === "Requests" ? (
        <RequestsTab />
      ) : (
        <ActivityHistoryTab />
      )}
    </>
  );
}
