"use client";

import Link from "next/link";
import { useState } from "react";
import { PaymentsPanel } from "@/components/payroll/PaymentsPanel";
import { PayslipsPanel } from "@/components/payroll/PayslipsPanel";
import { PayrollStatCard } from "@/components/payroll/PayrollStatCard";
import { PayrollStatusBadge } from "@/components/payroll/PayrollStatusBadge";
import { SalaryPanel } from "@/components/payroll/SalaryPanel";
import { RestrictionBanner } from "@/components/shared/RestrictionBanner";
import { PageHeader } from "@/components/super-admin/PageHeader";
import {
  netPayrollTrend,
  paymentRecords,
  paymentStatusLegend,
  payrollOverviewCards,
  payrollOverviewRestriction,
  payrollOverviewStats,
  payrollReviewHref,
  payrollRuns,
} from "@/data/payroll";

const tabs = [
  "Overview",
  "Runs",
  "Approvals",
  "Salary",
  "Payments",
  "Payslips",
] as const;

type Tab = (typeof tabs)[number];

function displayValue(value: string | null) {
  return value ?? "—";
}

function PlaceholderPanel({ title, body }: { title: string; body: string }) {
  return (
    <section className="rounded-[4px] border border-card-border bg-card p-5">
      <h2 className="text-[12px] font-bold uppercase tracking-[0.06em] text-[#1a1a1a]">
        {title}
      </h2>
      <p className="mt-3 text-[13px] text-muted">{body}</p>
    </section>
  );
}

function OverviewStatCard({
  label,
  value,
}: {
  label: string;
  value: string | number;
}) {
  const compact = String(value).length > 10;

  return (
    <div className="min-w-0 overflow-hidden rounded-[4px] border border-card-border border-t-[3px] border-t-accent bg-card px-4 py-4 sm:px-5">
      <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-muted">
        {label}
      </p>
      <p
        className={`mt-2 font-bold leading-none tracking-tight text-[#1a1a1a] ${
          compact
            ? "text-[18px] sm:text-[20px] xl:text-[22px]"
            : "text-[26px] xl:text-[28px]"
        }`}
      >
        {value}
      </p>
    </div>
  );
}

function OverviewPanel() {
  const maxAmount = Math.max(...netPayrollTrend.map((bar) => bar.amount));

  return (
    <>
      <RestrictionBanner>{payrollOverviewRestriction}</RestrictionBanner>

      <div className="mt-2.5 grid grid-cols-2 gap-2.5 lg:grid-cols-4">
        {payrollOverviewCards.map((card) => (
          <OverviewStatCard
            key={card.label}
            label={card.label}
            value={card.value}
          />
        ))}
      </div>

      <section className="mt-2.5 rounded-[4px] border border-card-border bg-card px-5 py-4">
        <h2 className="text-[12px] font-bold uppercase tracking-[0.06em] text-[#1a1a1a]">
          Net Payroll Trend
        </h2>
        <div className="mt-5 flex items-end gap-6 px-2 sm:gap-10 sm:px-8">
          {netPayrollTrend.map((bar) => (
            <div
              key={bar.month}
              className="flex min-w-0 flex-1 flex-col items-center"
            >
              <div className="flex h-36 w-full items-end">
                <div
                  className="w-full bg-accent"
                  style={{ height: `${(bar.amount / maxAmount) * 100}%` }}
                />
              </div>
              <p className="mt-2 text-[12px] text-muted">{bar.month}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

function RunsPanel() {
  return (
    <>
      <div className="grid grid-cols-2 gap-2.5 lg:grid-cols-4">
        <PayrollStatCard
          label="Period"
          value={payrollOverviewStats.period}
        />
        <PayrollStatCard
          label="Employees"
          value={payrollOverviewStats.employees}
        />
        <PayrollStatCard
          label="Net Payroll"
          value={payrollOverviewStats.netPayroll}
        />
        <PayrollStatCard
          label="Pending Approval"
          value={payrollOverviewStats.pendingApproval}
        />
      </div>

      <div className="mt-2.5 grid grid-cols-1 gap-3 xl:grid-cols-[minmax(0,1.7fr)_minmax(220px,0.85fr)]">
        <section className="rounded-[4px] border border-card-border bg-card px-5 py-4">
          <h2 className="text-[12px] font-bold uppercase tracking-[0.06em] text-[#1a1a1a]">
            Payroll Runs
          </h2>
          <div className="mt-3 overflow-x-auto">
            <table className="w-full min-w-[560px] border-collapse text-left">
              <thead>
                <tr className="border-b border-card-border">
                  {[
                    "Period",
                    "Employees",
                    "Net Amount",
                    "Status",
                    "Action",
                  ].map((col) => (
                    <th
                      key={col}
                      className="py-2.5 pr-4 text-[10.5px] font-semibold uppercase tracking-[0.08em] text-muted last:pr-0"
                    >
                      {col}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {payrollRuns.map((run) => (
                  <tr
                    key={run.periodSlug}
                    className="border-b border-card-border/80 last:border-b-0"
                  >
                    <td className="py-3.5 pr-4 text-[13px] font-semibold text-[#1a1a1a]">
                      {run.period}
                    </td>
                    <td className="py-3.5 pr-4 text-[13px] text-[#1a1a1a]">
                      {run.employees}
                    </td>
                    <td className="py-3.5 pr-4 text-[13px] text-[#1a1a1a]">
                      {run.netAmount}
                    </td>
                    <td className="py-3.5 pr-4">
                      <PayrollStatusBadge status={run.status} />
                    </td>
                    <td className="py-3.5">
                      {run.status === "Pending" ? (
                        <Link
                          href={`/super-admin/payroll/approvals/${run.periodSlug}`}
                          className="text-[12.5px] font-semibold text-accent hover:text-accent-hover"
                        >
                          Review
                        </Link>
                      ) : (
                        <button
                          type="button"
                          className="text-[12.5px] font-semibold text-accent hover:text-accent-hover"
                        >
                          View
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-[12px] text-muted-light">Sample data.</p>
        </section>

        <section className="rounded-[4px] border border-card-border bg-card px-5 py-4">
          <h2 className="text-[12px] font-bold uppercase tracking-[0.06em] text-[#1a1a1a]">
            Payment Statuses
          </h2>
          <ul className="mt-3 space-y-2.5">
            {paymentStatusLegend.map((status) => (
              <li key={status}>
                <PayrollStatusBadge status={status} />
              </li>
            ))}
          </ul>
        </section>
      </div>

      <section className="mt-2.5 rounded-[4px] border border-card-border bg-card px-5 py-4">
        <h2 className="text-[12px] font-bold uppercase tracking-[0.06em] text-[#1a1a1a]">
          Payment Records
        </h2>
        <div className="mt-3 overflow-x-auto">
          <table className="w-full min-w-[720px] border-collapse text-left">
            <thead>
              <tr className="border-b border-card-border">
                {[
                  "Employee",
                  "Period",
                  "Payable",
                  "Paid",
                  "Method",
                  "Reference",
                  "Status",
                ].map((col) => (
                  <th
                    key={col}
                    className="py-2.5 pr-4 text-[10.5px] font-semibold uppercase tracking-[0.08em] text-muted last:pr-0"
                  >
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {paymentRecords.map((row, index) => (
                <tr
                  key={`${row.employee}-${row.period}-${row.status}-${index}`}
                  className="border-b border-card-border/80 last:border-b-0"
                >
                  <td className="py-3.5 pr-4 text-[13px] font-semibold text-[#1a1a1a]">
                    {row.employee}
                  </td>
                  <td className="py-3.5 pr-4 text-[13px] text-[#1a1a1a]">
                    {row.period}
                  </td>
                  <td className="py-3.5 pr-4 text-[13px] text-[#1a1a1a]">
                    {row.payable}
                  </td>
                  <td className="py-3.5 pr-4 text-[13px] text-[#1a1a1a]">
                    {row.paid}
                  </td>
                  <td className="py-3.5 pr-4 text-[13px] text-[#1a1a1a]">
                    {displayValue(row.method)}
                  </td>
                  <td className="py-3.5 pr-4 text-[13px] text-[#1a1a1a]">
                    {displayValue(row.reference)}
                  </td>
                  <td className="py-3.5">
                    <PayrollStatusBadge status={row.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-[12px] text-muted-light">Sample data.</p>
      </section>
    </>
  );
}

function headerForTab(tab: Tab) {
  if (tab === "Overview") {
    return {
      title: "Payroll & Salary",
      subtitle: "Overview",
      actions: (
        <Link
          href={payrollReviewHref}
          className="inline-flex h-9 items-center rounded-[4px] bg-accent px-3.5 text-[12px] font-bold uppercase tracking-[0.05em] text-[#1a1a1a] transition-colors hover:bg-accent-hover"
        >
          Review Payroll
        </Link>
      ),
    };
  }

  if (tab === "Salary") {
    return {
      title: "Salary Management",
      subtitle: (
        <span>
          <Link href="/super-admin/payroll" className="hover:text-[#1a1a1a]">
            Payroll & Salary
          </Link>
          {" / Salary"}
        </span>
      ),
      actions: (
        <button
          type="button"
          className="inline-flex h-9 items-center rounded-[4px] bg-accent px-3.5 text-[12px] font-bold uppercase tracking-[0.05em] text-[#1a1a1a] transition-colors hover:bg-accent-hover"
        >
          Edit Salary
        </button>
      ),
    };
  }

  if (tab === "Payslips") {
    return {
      title: "Payslip Management",
      subtitle: (
        <span>
          <Link href="/super-admin/payroll" className="hover:text-[#1a1a1a]">
            Payroll & Salary
          </Link>
          {" / Payslips"}
        </span>
      ),
      actions: (
        <button
          type="button"
          className="inline-flex h-9 items-center rounded-[4px] bg-accent px-3.5 text-[12px] font-bold uppercase tracking-[0.05em] text-[#1a1a1a] transition-colors hover:bg-accent-hover"
        >
          Download Batch Report
        </button>
      ),
    };
  }

  if (tab === "Payments") {
    return {
      title: "Payment Records",
      subtitle: (
        <span>
          <Link href="/super-admin/payroll" className="hover:text-[#1a1a1a]">
            Payroll & Salary
          </Link>
          {" / Payments"}
        </span>
      ),
      actions: (
        <>
          <button
            type="button"
            className="inline-flex h-9 items-center rounded-[4px] border border-card-border bg-card px-3.5 text-[12.5px] font-semibold text-[#1a1a1a] transition-colors hover:bg-white"
          >
            Export
          </button>
          <button
            type="button"
            className="inline-flex h-9 items-center rounded-[4px] bg-accent px-3.5 text-[12px] font-bold uppercase tracking-[0.05em] text-[#1a1a1a] transition-colors hover:bg-accent-hover"
          >
            Mark as Paid
          </button>
        </>
      ),
    };
  }

  return {
    title: "Payroll & Salary",
    subtitle: "Restricted: payroll visibility requires salary permission",
    actions: (
      <button
        type="button"
        className="inline-flex h-9 items-center rounded-[4px] bg-[#1a1a1a] px-3.5 text-[12.5px] font-semibold text-white transition-colors hover:bg-[#2a2a2a]"
      >
        Download report
      </button>
    ),
  };
}

export function PayrollManagementView() {
  const [activeTab, setActiveTab] = useState<Tab>("Overview");
  const header = headerForTab(activeTab);

  return (
    <>
      <PageHeader
        title={header.title}
        subtitle={header.subtitle}
        actions={header.actions}
      />

      <div className="border-b border-card-border">
        <nav className="flex flex-wrap gap-x-5 gap-y-0">
          {tabs.map((tab) => {
            const active = tab === activeTab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={`relative pb-2.5 pt-0.5 text-[13px] transition-colors ${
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
        {activeTab === "Overview" ? <OverviewPanel /> : null}
        {activeTab === "Runs" ? <RunsPanel /> : null}
        {activeTab === "Salary" ? <SalaryPanel /> : null}
        {activeTab === "Payments" ? <PaymentsPanel /> : null}
        {activeTab === "Payslips" ? <PayslipsPanel /> : null}
        {activeTab !== "Overview" &&
        activeTab !== "Runs" &&
        activeTab !== "Salary" &&
        activeTab !== "Payments" &&
        activeTab !== "Payslips" ? (
          <PlaceholderPanel
            title={activeTab}
            body={`${activeTab} content is not included in this sample.`}
          />
        ) : null}
      </div>
    </>
  );
}
