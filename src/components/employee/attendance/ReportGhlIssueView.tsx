import Link from "next/link";
import { PageHeading } from "@/components/employee/PageHeading";
import { TopBar } from "@/components/employee/TopBar";
import { TimelineList } from "@/components/employee/attendance/TimelineList";
import { reportGhlIssue } from "@/data/employee-attendance";

const fieldClass =
  "h-10 w-full rounded-[4px] border border-card-border bg-white px-3 text-[13px] text-[#1a1a1a] outline-none focus:border-accent";

const labelClass =
  "mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.07em] text-muted";

export function ReportGhlIssueView() {
  return (
    <>
      <TopBar page="Report GHL Issue" />
      <PageHeading
        title="Report GHL Issue"
        badge={
          <span className="inline-flex items-center rounded-[3px] bg-[#f3ecd0] px-2 py-1 text-[11px] font-semibold text-[#7a6b1a]">
            Temporary Manual Mode
          </span>
        }
      />

      <div className="mb-2.5 rounded-[4px] border border-[#e6d89a] bg-[#fbf7e6] px-4 py-3 text-[12.5px] leading-relaxed text-[#5f5320]">
        {reportGhlIssue.banner}
      </div>

      <div className="grid grid-cols-1 items-start gap-2.5 pb-2 lg:grid-cols-[minmax(0,1.55fr)_minmax(280px,1fr)]">
        <section className="rounded-[4px] border border-card-border bg-card px-5 py-4">
          <h2 className="text-[13px] font-semibold text-[#1a1a1a]">
            Issue details
          </h2>

          <div className="mt-4 space-y-3.5">
            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              <label className="block">
                <span className={labelClass}>Issue category *</span>
                <select
                  className={fieldClass}
                  defaultValue={reportGhlIssue.category}
                >
                  <option>Missing start-day event</option>
                  <option>Missing break event</option>
                  <option>Missing end-day event</option>
                  <option>Incorrect timestamp</option>
                </select>
              </label>
              <label className="block">
                <span className={labelClass}>Affected date *</span>
                <input
                  className={fieldClass}
                  defaultValue={reportGhlIssue.affectedDate}
                />
              </label>
            </div>

            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              <label className="block">
                <span className={labelClass}>Approximate issue time *</span>
                <input
                  className={fieldClass}
                  defaultValue={reportGhlIssue.issueTime}
                />
              </label>
              <label className="block">
                <span className={labelClass}>Missing event type</span>
                <input
                  className={fieldClass}
                  defaultValue={reportGhlIssue.missingEventType}
                />
              </label>
            </div>

            <label className="block">
              <span className={labelClass}>Description *</span>
              <textarea
                rows={4}
                className="w-full rounded-[4px] border border-card-border bg-white px-3 py-2.5 text-[13px] text-[#1a1a1a] outline-none focus:border-accent"
                defaultValue={reportGhlIssue.description}
              />
            </label>

            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              <label className="block">
                <span className={labelClass}>Supporting attachment</span>
                <span
                  className={`${fieldClass} inline-flex cursor-pointer items-center text-muted`}
                >
                  Upload screenshot (optional)
                  <input type="file" className="sr-only" />
                </span>
              </label>
              <label className="block">
                <span className={labelClass}>Related attendance record</span>
                <select className={fieldClass} defaultValue="">
                  <option value="">Select record (optional)</option>
                  <option>11 Dec 2026 · Working</option>
                  <option>10 Dec 2026 · Incomplete</option>
                </select>
              </label>
            </div>
          </div>

          <div className="mt-5 flex flex-wrap gap-2.5">
            <button
              type="button"
              className="inline-flex h-9 items-center justify-center rounded-[4px] bg-accent px-3.5 text-[12.5px] font-semibold text-[#1a1a1a] transition-colors hover:bg-accent-hover"
            >
              Submit report
            </button>
            <Link
              href="/employee/attendance"
              className="inline-flex h-9 items-center justify-center rounded-[4px] border border-[#1a1a1a] bg-card px-3.5 text-[12.5px] font-semibold text-[#1a1a1a] transition-colors hover:bg-[#fafaf7]"
            >
              Cancel
            </Link>
          </div>
        </section>

        <div className="flex flex-col gap-2.5">
          <section className="rounded-[4px] border border-card-border bg-card px-5 py-4">
            <h2 className="text-[13px] font-semibold text-[#1a1a1a]">
              Manual fallback controls
            </h2>
            <div className="mt-3.5 flex flex-col gap-2 sm:flex-row">
              {reportGhlIssue.fallbackActions.map((action) =>
                action.state === "primary" ? (
                  <button
                    key={action.label}
                    type="button"
                    className="inline-flex h-10 flex-1 items-center justify-center rounded-[4px] bg-accent px-3 text-[12.5px] font-semibold text-[#1a1a1a] transition-colors hover:bg-accent-hover"
                  >
                    {action.label}
                  </button>
                ) : (
                  <button
                    key={action.label}
                    type="button"
                    disabled
                    className="inline-flex h-10 flex-1 cursor-not-allowed items-center justify-center rounded-[4px] border border-card-border bg-[#f3f3ee] px-3 text-[12.5px] font-semibold text-muted-light"
                  >
                    {action.label}
                  </button>
                ),
              )}
            </div>
          </section>

          <section className="rounded-[4px] border border-card-border bg-card px-5 py-4">
            <h2 className="text-[13px] font-semibold text-[#1a1a1a]">
              Timeline with sources
            </h2>
            <div className="mt-1">
              <TimelineList
                events={reportGhlIssue.timeline}
                footer="Overlaps are flagged for HR review. Approved records are never replaced silently."
              />
            </div>
          </section>
        </div>
      </div>
    </>
  );
}
