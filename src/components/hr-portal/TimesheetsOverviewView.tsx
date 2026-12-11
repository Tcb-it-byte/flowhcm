import Link from "next/link";
import { MetricCard } from "@/components/hr-portal/MetricCard";
import { PillBadge, type PillTone } from "@/components/hr-portal/PillBadge";
import { TopBar } from "@/components/hr-portal/TopBar";
import { hrTimesheetMetrics, hrTimesheetRows } from "@/data/hr-timesheets";

const outlineBtn =
  "inline-flex h-9 items-center rounded-[4px] border border-card-border bg-card px-3.5 text-[12.5px] font-semibold text-[#1a1a1a] transition-colors hover:bg-white";
const primaryBtn =
  "inline-flex h-9 items-center rounded-[4px] bg-accent px-3.5 text-[12.5px] font-semibold text-[#1a1a1a] transition-colors hover:bg-accent-hover";
const rowBtn =
  "inline-flex h-7 items-center rounded-[4px] border border-card-border bg-white px-2.5 text-[11.5px] font-semibold text-[#1a1a1a] hover:bg-[#fafaf7]";

function statusTone(status: string): PillTone {
  if (status === "Approved") return "success";
  return "warning";
}

export function TimesheetsOverviewView() {
  return (
    <>
      <TopBar />

      <header className="mb-4 flex flex-wrap items-start justify-between gap-3">
        <h1 className="text-[24px] font-bold uppercase leading-tight tracking-[0.01em] text-[#1f1f1f]">
          Timesheets · Dec 2026
        </h1>
        <div className="flex flex-wrap items-center gap-2">
          <Link href="/hr/attendance/dialogs" className={outlineBtn}>
            Dialogs
          </Link>
          <button type="button" className={outlineBtn}>
            Export monthly timesheets
          </button>
          <button type="button" className={primaryBtn}>
            Mark reviewed
          </button>
        </div>
      </header>

      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 xl:grid-cols-4">
        {hrTimesheetMetrics.map((metric) => (
          <MetricCard key={metric.label} {...metric} />
        ))}
      </div>

      <section className="mt-2.5 overflow-hidden rounded-[4px] border border-card-border bg-card">
        <div className="border-b border-card-border px-4 py-3">
          <h2 className="text-[13px] font-semibold text-[#1a1a1a]">
            Employee timesheets
          </h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[860px] border-collapse text-left">
            <thead>
              <tr className="border-b border-card-border">
                {[
                  "Employee",
                  "Scheduled",
                  "Recorded",
                  "Breaks",
                  "Overtime",
                  "Status",
                  "",
                ].map((col, index) => (
                  <th
                    key={`${col}-${index}`}
                    className="px-4 py-3 text-[10.5px] font-semibold uppercase tracking-[0.08em] text-muted"
                  >
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {hrTimesheetRows.map((row) => (
                <tr
                  key={row.id}
                  className="border-b border-card-border/80 last:border-b-0"
                >
                  <td className="px-4 py-3.5 text-[13px] font-semibold text-[#1a1a1a]">
                    {row.employee}
                  </td>
                  <td className="px-4 py-3.5 text-[13px] text-[#1a1a1a]">
                    {row.scheduled}
                  </td>
                  <td className="px-4 py-3.5 text-[13px] text-[#1a1a1a]">
                    {row.recorded}
                  </td>
                  <td className="px-4 py-3.5 text-[13px] text-[#1a1a1a]">
                    {row.breaks}
                  </td>
                  <td className="px-4 py-3.5 text-[13px] text-[#1a1a1a]">
                    {row.overtime}
                  </td>
                  <td className="px-4 py-3.5">
                    <PillBadge
                      label={row.status}
                      tone={statusTone(row.status)}
                    />
                  </td>
                  <td className="px-4 py-3.5">
                    <Link
                      href={`/hr/timesheets/working-hours/${row.id}`}
                      className={rowBtn}
                    >
                      Review
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="border-t border-card-border px-4 py-3 text-[11.5px] text-muted">
          Unresolved attendance issues must be flagged before payroll
          preparation.
        </p>
      </section>
    </>
  );
}
