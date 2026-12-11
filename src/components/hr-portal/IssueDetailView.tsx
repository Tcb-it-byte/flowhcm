import Link from "next/link";
import { PillBadge } from "@/components/hr-portal/PillBadge";
import { TopBar } from "@/components/hr-portal/TopBar";
import { hrIssueDetail } from "@/data/hr-attendance";

const outlineBtn =
  "inline-flex h-9 items-center rounded-[4px] border border-card-border bg-card px-3.5 text-[12.5px] font-semibold text-[#1a1a1a] transition-colors hover:bg-white";
const primaryBtn =
  "inline-flex h-9 items-center rounded-[4px] bg-accent px-3.5 text-[12.5px] font-semibold text-[#1a1a1a] transition-colors hover:bg-accent-hover";

export function IssueDetailView() {
  const issue = hrIssueDetail;

  return (
    <>
      <TopBar />

      <header className="mb-4 flex flex-wrap items-start justify-between gap-3">
        <h1 className="text-[24px] font-bold uppercase leading-tight tracking-[0.01em] text-[#1f1f1f]">
          Issue {issue.id}
        </h1>
        <div className="flex flex-wrap items-center gap-2">
          <button type="button" className={outlineBtn}>
            Escalate to Super Admin
          </button>
          <Link href="/hr/attendance/issues" className={outlineBtn}>
            Back
          </Link>
        </div>
      </header>

      <div className="grid grid-cols-1 items-start gap-2.5 xl:grid-cols-2">
        <section className="rounded-[4px] border border-card-border bg-card p-4">
          <h2 className="text-[13px] font-semibold text-[#1a1a1a]">Report</h2>
          <dl className="mt-3 space-y-2.5 text-[12.5px]">
            <div className="flex items-start justify-between gap-3">
              <dt className="text-muted">Employee</dt>
              <dd className="text-right font-semibold text-[#1a1a1a]">
                {issue.report.employee}
              </dd>
            </div>
            <div className="flex items-start justify-between gap-3">
              <dt className="text-muted">Category</dt>
              <dd className="text-right font-semibold text-[#1a1a1a]">
                {issue.report.category}
              </dd>
            </div>
            <div className="flex items-start justify-between gap-3">
              <dt className="text-muted">Affected date</dt>
              <dd className="text-right font-medium text-[#1a1a1a]">
                {issue.report.affectedDate}
              </dd>
            </div>
            <div className="flex items-start justify-between gap-3">
              <dt className="text-muted">Approx. time</dt>
              <dd className="text-right font-medium text-[#1a1a1a]">
                {issue.report.approxTime}
              </dd>
            </div>
            <div className="flex items-start justify-between gap-3">
              <dt className="text-muted">Reported</dt>
              <dd className="text-right font-medium text-[#1a1a1a]">
                {issue.report.reported}
              </dd>
            </div>
            <div className="flex items-center justify-between gap-3">
              <dt className="text-muted">Fallback</dt>
              <dd>
                <PillBadge label={issue.report.fallback} tone="warning" />
              </dd>
            </div>
          </dl>
          <p className="mt-4 border-t border-card-border pt-3 text-[12.5px] leading-relaxed text-muted">
            {issue.report.note}
          </p>
        </section>

        <section className="rounded-[4px] border border-card-border bg-card p-4">
          <h2 className="text-[13px] font-semibold text-[#1a1a1a]">
            Investigation
          </h2>
          <dl className="mt-3 space-y-2.5 text-[12.5px]">
            {issue.investigation.map((row) => (
              <div
                key={row.label}
                className="flex items-start justify-between gap-3"
              >
                <dt className="text-muted">{row.label}</dt>
                <dd className="text-right">
                  {row.badge ? (
                    <PillBadge label={row.value} tone="warning" />
                  ) : (
                    <span className="font-medium text-[#1a1a1a]">{row.value}</span>
                  )}
                </dd>
              </div>
            ))}
          </dl>
          <div className="mt-4 flex flex-wrap gap-2">
            <button type="button" className={outlineBtn}>
              Verify GHL records
            </button>
            <button type="button" className={outlineBtn}>
              Compare fallback entries
            </button>
          </div>
        </section>

        <section className="rounded-[4px] border border-card-border bg-card p-4">
          <h2 className="text-[13px] font-semibold text-[#1a1a1a]">
            Investigation notes
          </h2>
          <textarea
            className="mt-3 min-h-[120px] w-full rounded-[4px] border border-card-border bg-white px-3 py-2 text-[12.5px] text-[#1a1a1a] outline-none placeholder:text-muted-light focus:border-accent"
            placeholder="Add an investigation note..."
          />
        </section>

        <section className="rounded-[4px] border border-card-border bg-card p-4">
          <h2 className="text-[13px] font-semibold text-[#1a1a1a]">
            HR decision
          </h2>
          <div className="mt-4 flex flex-wrap gap-2">
            <button type="button" className={primaryBtn}>
              Approve correction
            </button>
            <button type="button" className={outlineBtn}>
              Reject with explanation
            </button>
          </div>
          <button type="button" className={`${outlineBtn} mt-2`}>
            Close fallback period
          </button>
          <p className="mt-4 border-t border-card-border pt-3 text-[11.5px] text-muted">
            Original GHL events are never changed or deleted.
          </p>
        </section>
      </div>
    </>
  );
}
