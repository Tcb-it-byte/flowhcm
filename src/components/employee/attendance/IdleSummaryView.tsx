import Link from "next/link";
import { PageHeading } from "@/components/employee/PageHeading";
import { TopBar } from "@/components/employee/TopBar";
import {
  idlePolicyPoints,
  idleReviewStyles,
  idleSummaryRows,
} from "@/data/employee-attendance-extra";

export function IdleSummaryView() {
  return (
    <>
      <TopBar page="Idle Summary" />
      <PageHeading
        title="Idle Summary"
        actions={
          <Link
            href="/employee/attendance"
            className="inline-flex h-9 items-center justify-center rounded-[4px] border border-[#1a1a1a] bg-card px-3.5 text-[12.5px] font-semibold text-[#1a1a1a] transition-colors hover:bg-[#fafaf7]"
          >
            Back to attendance
          </Link>
        }
      />

      <div className="grid grid-cols-1 items-start gap-2.5 pb-2 lg:grid-cols-[minmax(0,1.55fr)_minmax(280px,1fr)]">
        <section className="rounded-[4px] border border-card-border bg-card">
          <div className="border-b border-card-border px-5 py-4">
            <h2 className="text-[13px] font-semibold text-[#1a1a1a]">
              Idle events from GHL
            </h2>
          </div>

          <div className="overflow-x-auto px-5">
            <table className="w-full min-w-[720px] text-left">
              <thead>
                <tr className="border-b border-card-border text-[10.5px] font-semibold uppercase tracking-[0.06em] text-muted">
                  <th className="py-3 pr-3 font-semibold">Date</th>
                  <th className="py-3 pr-3 font-semibold">Idle start</th>
                  <th className="py-3 pr-3 font-semibold">Idle end</th>
                  <th className="py-3 pr-3 font-semibold">Duration</th>
                  <th className="py-3 pr-3 font-semibold">Source</th>
                  <th className="py-3 font-semibold">Review status</th>
                </tr>
              </thead>
              <tbody>
                {idleSummaryRows.map((row, index) => (
                  <tr
                    key={`${row.date}-${row.idleStart}-${index}`}
                    className="border-b border-card-border last:border-b-0"
                  >
                    <td className="py-3 pr-3 text-[13px] font-medium text-[#1a1a1a]">
                      {row.date}
                    </td>
                    <td className="py-3 pr-3 text-[13px] tabular-nums text-[#1a1a1a]">
                      {row.idleStart}
                    </td>
                    <td className="py-3 pr-3 text-[13px] tabular-nums text-[#1a1a1a]">
                      {row.idleEnd}
                    </td>
                    <td className="py-3 pr-3 text-[13px] text-[#1a1a1a]">
                      {row.duration}
                    </td>
                    <td className="py-3 pr-3 text-[13px] text-[#1a1a1a]">
                      {row.source}
                    </td>
                    <td className="py-3">
                      <span
                        className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${idleReviewStyles[row.reviewStatus]}`}
                      >
                        {row.reviewStatus}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="rounded-[4px] border border-card-border bg-card px-5 py-4">
          <h2 className="text-[13px] font-semibold text-[#1a1a1a]">
            How idle time is treated
          </h2>

          <ul className="mt-3">
            {idlePolicyPoints.map((point, index) => (
              <li
                key={point}
                className={`py-2.5 text-[13px] text-[#1a1a1a] ${
                  index < idlePolicyPoints.length - 1
                    ? "border-b border-card-border"
                    : ""
                }`}
              >
                {point}
              </li>
            ))}
          </ul>

          <button
            type="button"
            className="mt-4 inline-flex h-9 w-full items-center justify-center rounded-[4px] border border-[#1a1a1a] bg-card px-3.5 text-[12.5px] font-semibold text-[#1a1a1a] transition-colors hover:bg-[#fafaf7] sm:w-auto"
          >
            Raise a query
          </button>
        </section>
      </div>
    </>
  );
}
