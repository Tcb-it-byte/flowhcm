import Link from "next/link";
import { PageHeading } from "@/components/employee/PageHeading";
import { TopBar } from "@/components/employee/TopBar";
import {
  ghlIssueReports,
  ghlIssueSelected,
  ghlIssueStatusStyles,
} from "@/data/employee-ghl-issues";

export function GhlIssueStatusView() {
  return (
    <>
      <TopBar page="GHL Issue Status" />
      <PageHeading
        title="GHL Issue Status"
        actions={
          <Link
            href="/employee/attendance/report-issue"
            className="inline-flex h-9 items-center justify-center rounded-[4px] bg-accent px-3.5 text-[12.5px] font-semibold text-[#1a1a1a] transition-colors hover:bg-accent-hover"
          >
            Report new issue
          </Link>
        }
      />

      <div className="grid grid-cols-1 items-start gap-2.5 lg:grid-cols-[minmax(0,1.55fr)_minmax(260px,1fr)]">
        <section className="rounded-[4px] border border-card-border bg-card">
          <div className="border-b border-card-border px-5 py-4">
            <h2 className="text-[13px] font-semibold text-[#1a1a1a]">
              My reports
            </h2>
          </div>
          <div className="overflow-x-auto px-5">
            <table className="w-full min-w-[640px] text-left">
              <thead>
                <tr className="border-b border-card-border text-[10.5px] font-semibold uppercase tracking-[0.06em] text-muted">
                  <th className="py-3 pr-3 font-semibold">Report</th>
                  <th className="py-3 pr-3 font-semibold">Category</th>
                  <th className="py-3 pr-3 font-semibold">Date</th>
                  <th className="py-3 pr-3 font-semibold">Status</th>
                  <th className="py-3 font-semibold">Action</th>
                </tr>
              </thead>
              <tbody>
                {ghlIssueReports.map((row) => (
                  <tr
                    key={row.id}
                    className="border-b border-card-border last:border-b-0"
                  >
                    <td className="py-3 pr-3 text-[13px] font-medium text-[#1a1a1a]">
                      {row.id}
                    </td>
                    <td className="py-3 pr-3 text-[13px] text-[#1a1a1a]">
                      {row.category}
                    </td>
                    <td className="py-3 pr-3 text-[13px] text-[#1a1a1a]">
                      {row.date}
                    </td>
                    <td className="py-3 pr-3">
                      <span
                        className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${ghlIssueStatusStyles[row.status]}`}
                      >
                        {row.status}
                      </span>
                    </td>
                    <td className="py-3">
                      <button
                        type="button"
                        className="inline-flex h-8 items-center justify-center rounded-[4px] border border-[#1a1a1a] bg-card px-3 text-[12px] font-semibold text-[#1a1a1a] transition-colors hover:bg-[#fafaf7]"
                      >
                        View
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="rounded-[4px] border border-card-border bg-card px-5 py-4">
          <h2 className="text-[13px] font-semibold text-[#1a1a1a]">
            Report {ghlIssueSelected.id}
          </h2>
          <ul className="mt-3">
            <li className="flex items-center justify-between gap-3 border-b border-card-border py-2.5 text-[12.5px]">
              <span className="text-muted">Reported</span>
              <span className="font-semibold text-[#1a1a1a]">
                {ghlIssueSelected.reported}
              </span>
            </li>
            <li className="flex items-center justify-between gap-3 border-b border-card-border py-2.5 text-[12.5px]">
              <span className="text-muted">Fallback period</span>
              <span className="font-semibold text-[#1a1a1a]">
                {ghlIssueSelected.fallbackPeriod}
              </span>
            </li>
            <li className="flex items-center justify-between gap-3 py-2.5 text-[12.5px]">
              <span className="text-muted">Status</span>
              <span
                className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${ghlIssueStatusStyles[ghlIssueSelected.status]}`}
              >
                {ghlIssueSelected.status}
              </span>
            </li>
          </ul>
        </section>
      </div>

      <div className="mt-2.5 grid grid-cols-1 items-start gap-2.5 pb-2 lg:grid-cols-2">
        <section className="rounded-[4px] border border-card-border bg-card px-5 py-4">
          <h2 className="text-[13px] font-semibold text-[#1a1a1a]">Progress</h2>
          <ul className="mt-3">
            {ghlIssueSelected.progress.map((step, index) => (
              <li
                key={step.label}
                className={`flex items-center justify-between gap-3 py-2.5 text-[12.5px] ${
                  index < ghlIssueSelected.progress.length - 1
                    ? "border-b border-card-border"
                    : ""
                }`}
              >
                <span className="text-[#1a1a1a]">{step.label}</span>
                <span
                  className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${ghlIssueStatusStyles[step.tag]}`}
                >
                  {step.tag}
                </span>
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-[4px] border border-card-border bg-card px-5 py-4">
          <h2 className="text-[13px] font-semibold text-[#1a1a1a]">
            HR response
          </h2>
          <p className="mt-3 text-[13px] leading-relaxed text-[#1a1a1a]">
            {ghlIssueSelected.hrResponse.body}
          </p>
          <p className="mt-3 text-[11.5px] text-muted">
            {ghlIssueSelected.hrResponse.meta}
          </p>
        </section>
      </div>
    </>
  );
}
