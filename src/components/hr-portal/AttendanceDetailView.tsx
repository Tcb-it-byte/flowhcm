import Link from "next/link";
import { PillBadge } from "@/components/hr-portal/PillBadge";
import { TopBar } from "@/components/hr-portal/TopBar";
import { hrAttendanceDayDetail } from "@/data/hr-attendance";

const outlineBtn =
  "inline-flex h-9 items-center rounded-[4px] border border-card-border bg-card px-3.5 text-[12.5px] font-semibold text-[#1a1a1a] transition-colors hover:bg-white";
const primaryBtn =
  "inline-flex h-9 items-center rounded-[4px] bg-accent px-3.5 text-[12.5px] font-semibold text-[#1a1a1a] transition-colors hover:bg-accent-hover";

export function AttendanceDetailView() {
  const detail = hrAttendanceDayDetail;

  return (
    <>
      <TopBar />

      <header className="mb-4 flex flex-wrap items-start justify-between gap-3">
        <h1 className="text-[24px] font-bold uppercase leading-tight tracking-[0.01em] text-[#1f1f1f]">
          {detail.title}
        </h1>
        <div className="flex flex-wrap items-center gap-2">
          <button type="button" className={primaryBtn}>
            Create correction
          </button>
          <Link href="/hr/attendance/daily" className={outlineBtn}>
            Back
          </Link>
        </div>
      </header>

      <div className="grid grid-cols-1 items-start gap-2.5 xl:grid-cols-2">
        <section className="rounded-[4px] border border-card-border bg-card p-4">
          <dl className="space-y-2.5 text-[12.5px]">
            <div className="flex items-start justify-between gap-3">
              <dt className="text-muted">Employee</dt>
              <dd className="text-right font-semibold text-[#1a1a1a]">
                {detail.employee.name}
              </dd>
            </div>
            <div className="flex items-center justify-between gap-3">
              <dt className="text-muted">Method</dt>
              <dd>
                <PillBadge label={detail.employee.method} tone="neutral" />
              </dd>
            </div>
            <div className="flex items-start justify-between gap-3">
              <dt className="text-muted">Shift</dt>
              <dd className="text-right font-medium text-[#1a1a1a]">
                {detail.employee.shift}
              </dd>
            </div>
            <div className="flex items-center justify-between gap-3">
              <dt className="text-muted">GHL sync</dt>
              <dd>
                <PillBadge label={detail.employee.ghlSync} tone="success" />
              </dd>
            </div>
          </dl>
        </section>

        <section className="rounded-[4px] border border-card-border bg-card p-4">
          <dl className="space-y-2.5 text-[12.5px]">
            <div className="flex items-start justify-between gap-3">
              <dt className="text-muted">Net working hours</dt>
              <dd className="text-right font-semibold text-[#1a1a1a]">
                {detail.summary.netWorkingHours}
              </dd>
            </div>
            <div className="flex items-start justify-between gap-3">
              <dt className="text-muted">Break intervals</dt>
              <dd className="text-right font-medium text-[#1a1a1a]">
                {detail.summary.breakIntervals}
              </dd>
            </div>
            <div className="flex items-start justify-between gap-3">
              <dt className="text-muted">Idle events (GHL)</dt>
              <dd className="text-right font-medium text-[#1a1a1a]">
                {detail.summary.idleEvents}
              </dd>
            </div>
            <div className="flex items-center justify-between gap-3">
              <dt className="text-muted">Final status</dt>
              <dd>
                <PillBadge label={detail.summary.finalStatus} tone="warning" />
              </dd>
            </div>
          </dl>
        </section>
      </div>

      <div className="mt-2.5 grid grid-cols-1 items-start gap-2.5 xl:grid-cols-[minmax(0,1.45fr)_minmax(280px,1fr)]">
        <section className="overflow-hidden rounded-[4px] border border-card-border bg-card">
          <div className="border-b border-card-border px-4 py-3">
            <h2 className="text-[13px] font-semibold text-[#1a1a1a]">
              Original attendance events
            </h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[560px] border-collapse text-left">
              <thead>
                <tr className="border-b border-card-border">
                  {["Time", "Event", "Source", "Processing"].map((col) => (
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
                {detail.events.map((row) => (
                  <tr
                    key={`${row.time}-${row.event}`}
                    className="border-b border-card-border/80 last:border-b-0"
                  >
                    <td className="px-4 py-3.5 text-[13px] text-[#1a1a1a]">
                      {row.time}
                    </td>
                    <td className="px-4 py-3.5 text-[13px] font-medium text-[#1a1a1a]">
                      {row.event}
                    </td>
                    <td className="px-4 py-3.5 text-[13px] text-[#1a1a1a]">
                      {row.source}
                    </td>
                    <td className="px-4 py-3.5">
                      <PillBadge
                        label={row.processing}
                        tone={
                          row.processing === "Processed" ? "success" : "warning"
                        }
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="rounded-[4px] border border-card-border bg-card p-4">
          <h2 className="text-[13px] font-semibold text-[#1a1a1a]">
            Reports, corrections, approvals
          </h2>
          <ul className="mt-3 space-y-2.5">
            {detail.related.map((row) => (
              <li
                key={row.label}
                className="flex items-center justify-between gap-3 border-b border-card-border/80 py-2.5 text-[12.5px] last:border-b-0"
              >
                {row.label.startsWith("Correction ") ? (
                  <Link
                    href={`/hr/attendance/corrections/${row.label.replace("Correction ", "")}`}
                    className="font-medium text-[#1a1a1a] hover:underline"
                  >
                    {row.label}
                  </Link>
                ) : (
                  <span className="font-medium text-[#1a1a1a]">{row.label}</span>
                )}
                {row.status === "None yet" ? (
                  <span className="text-muted">{row.status}</span>
                ) : (
                  <PillBadge
                    label={row.status}
                    tone={row.status === "Resolved" ? "success" : "warning"}
                  />
                )}
              </li>
            ))}
          </ul>
        </section>
      </div>
    </>
  );
}
