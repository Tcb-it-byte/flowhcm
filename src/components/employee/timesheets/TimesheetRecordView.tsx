import Link from "next/link";
import { PageHeading } from "@/components/employee/PageHeading";
import { TopBar } from "@/components/employee/TopBar";
import { timesheetRecordDetail } from "@/data/employee-timesheet-detail";

export function TimesheetRecordView() {
  const record = timesheetRecordDetail;

  return (
    <>
      <TopBar page="Timesheet Record" />
      <PageHeading
        title={record.title}
        actions={
          <>
            <Link
              href="/employee/timesheets/correction"
              className="inline-flex h-9 items-center justify-center rounded-[4px] bg-accent px-3.5 text-[12.5px] font-semibold text-[#1a1a1a] transition-colors hover:bg-accent-hover"
            >
              Request correction
            </Link>
            <button
              type="button"
              className="inline-flex h-9 items-center justify-center rounded-[4px] border border-[#1a1a1a] bg-card px-3.5 text-[12.5px] font-semibold text-[#1a1a1a] transition-colors hover:bg-[#fafaf7]"
            >
              Download
            </button>
            <Link
              href="/employee/timesheets"
              className="inline-flex h-9 items-center justify-center rounded-[4px] border border-[#1a1a1a] bg-card px-3.5 text-[12.5px] font-semibold text-[#1a1a1a] transition-colors hover:bg-[#fafaf7]"
            >
              Back
            </Link>
          </>
        }
      />

      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 xl:grid-cols-5">
        {record.metrics.map((metric) => (
          <div
            key={metric.label}
            className="rounded-[4px] border border-card-border bg-card px-4 py-3.5"
          >
            <p className="text-[12.5px] font-medium text-muted">{metric.label}</p>
            <p className="mt-2 text-[22px] font-bold leading-none tracking-tight text-[#1a1a1a]">
              {metric.value}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-2.5 grid grid-cols-1 items-start gap-2.5 lg:grid-cols-2">
        <section className="rounded-[4px] border border-card-border bg-card px-5 py-4">
          <h2 className="text-[13px] font-semibold text-[#1a1a1a]">
            Calculation
          </h2>
          <p className="mt-3 text-[13px] text-[#1a1a1a]">
            {record.calculation.formula}
          </p>
          <p className="mt-2 text-[13px] font-semibold text-[#1a1a1a]">
            {record.calculation.result}
          </p>
          <p className="mt-2 text-[12px] text-muted">{record.calculation.note}</p>
        </section>

        <section className="rounded-[4px] border border-card-border bg-card px-5 py-4">
          <h2 className="text-[13px] font-semibold text-[#1a1a1a]">Status</h2>
          <ul className="mt-3">
            <li className="flex items-center justify-between gap-3 border-b border-card-border py-2.5 text-[12.5px]">
              <span className="text-muted">Record status</span>
              <span className="inline-flex items-center rounded-full bg-[#f3ecd0] px-2.5 py-0.5 text-[11px] font-semibold text-[#7a6b1a]">
                {record.status.recordStatus}
              </span>
            </li>
            <li className="flex items-center justify-between gap-3 border-b border-card-border py-2.5 text-[12.5px]">
              <span className="text-muted">Correction</span>
              <span className="inline-flex items-center rounded-full bg-[#f3ecd0] px-2.5 py-0.5 text-[11px] font-semibold text-[#7a6b1a]">
                {record.status.correction}
              </span>
            </li>
            <li className="flex items-center justify-between gap-3 py-2.5 text-[12.5px]">
              <span className="text-muted">Used in payroll</span>
              <span className="font-semibold text-[#1a1a1a]">
                {record.status.payroll}
              </span>
            </li>
          </ul>
        </section>
      </div>

      <section className="mt-2.5 rounded-[4px] border border-card-border bg-card pb-1">
        <div className="border-b border-card-border px-5 py-4">
          <h2 className="text-[13px] font-semibold text-[#1a1a1a]">
            Source events
          </h2>
        </div>
        <div className="overflow-x-auto px-5">
          <table className="w-full min-w-[480px] text-left">
            <thead>
              <tr className="border-b border-card-border text-[10.5px] font-semibold uppercase tracking-[0.06em] text-muted">
                <th className="py-3 pr-3 font-semibold">Time</th>
                <th className="py-3 pr-3 font-semibold">Event</th>
                <th className="py-3 font-semibold">Source</th>
              </tr>
            </thead>
            <tbody>
              {record.events.map((row) => (
                <tr
                  key={`${row.time}-${row.event}`}
                  className="border-b border-card-border last:border-b-0"
                >
                  <td className="py-3 pr-3 text-[13px] tabular-nums text-[#1a1a1a]">
                    {row.time}
                  </td>
                  <td className="py-3 pr-3 text-[13px] font-medium text-[#1a1a1a]">
                    {row.event}
                  </td>
                  <td className="py-3 text-[13px] text-[#1a1a1a]">{row.source}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}
