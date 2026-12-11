import Link from "next/link";
import { PillBadge } from "@/components/hr-portal/PillBadge";
import { TopBar } from "@/components/hr-portal/TopBar";
import {
  hrFallbackDelayedEvents,
  hrFallbackEmployees,
  hrFallbackManualEvents,
} from "@/data/hr-attendance";

const outlineBtn =
  "inline-flex h-9 items-center rounded-[4px] border border-card-border bg-card px-3.5 text-[12.5px] font-semibold text-[#1a1a1a] transition-colors hover:bg-white";
const primaryBtn =
  "inline-flex h-9 items-center rounded-[4px] bg-accent px-3.5 text-[12.5px] font-semibold text-[#1a1a1a] transition-colors hover:bg-accent-hover";
const rowBtn =
  "inline-flex h-7 items-center rounded-[4px] border border-card-border bg-white px-2.5 text-[11.5px] font-semibold text-[#1a1a1a] hover:bg-[#fafaf7]";

export function FallbackView() {
  return (
    <>
      <TopBar />

      <header className="mb-4 flex flex-wrap items-start justify-between gap-3">
        <h1 className="text-[24px] font-bold uppercase leading-tight tracking-[0.01em] text-[#1f1f1f]">
          Temporary Manual Fallback
        </h1>
        <button type="button" className={primaryBtn}>
          Reconcile overlaps
        </button>
      </header>

      <div className="grid grid-cols-1 items-start gap-2.5 xl:grid-cols-[minmax(0,1.55fr)_minmax(260px,1fr)]">
        <section className="overflow-hidden rounded-[4px] border border-card-border bg-card">
          <div className="border-b border-card-border px-4 py-3">
            <h2 className="text-[13px] font-semibold text-[#1a1a1a]">
              Employees in fallback
            </h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[720px] border-collapse text-left">
              <thead>
                <tr className="border-b border-card-border">
                  {[
                    "Employee",
                    "Since",
                    "Manual events",
                    "GHL restored",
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
                {hrFallbackEmployees.map((row) => (
                  <tr
                    key={row.employee}
                    className="border-b border-card-border/80 last:border-b-0"
                  >
                    <td className="px-4 py-3.5 text-[13px] font-semibold text-[#1a1a1a]">
                      {row.employee}
                    </td>
                    <td className="px-4 py-3.5 text-[13px] text-[#1a1a1a]">
                      {row.since}
                    </td>
                    <td className="px-4 py-3.5 text-[13px] text-[#1a1a1a]">
                      {row.manualEvents}
                    </td>
                    <td className="px-4 py-3.5">
                      <PillBadge label={row.ghlRestored} tone="warning" />
                    </td>
                    <td className="px-4 py-3.5">
                      <PillBadge label={row.status} tone="warning" />
                    </td>
                    <td className="px-4 py-3.5">
                      <Link
                        href="/hr/attendance/issues/GHL-021"
                        className={rowBtn}
                      >
                        Open
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="flex flex-wrap gap-2 border-t border-card-border px-4 py-3">
            <button type="button" className={outlineBtn}>
              Approve corrections
            </button>
            <button type="button" className={primaryBtn}>
              Close fallback period
            </button>
          </div>
        </section>

        <aside className="rounded-[4px] border border-card-border bg-card p-4">
          <h2 className="text-[13px] font-semibold text-[#1a1a1a]">
            Return-to-GHL rule
          </h2>
          <p className="mt-3 text-[12.5px] leading-relaxed text-muted">
            Closing the fallback does not erase or overwrite manual attendance
            history.
          </p>
        </aside>
      </div>

      <div className="mt-2.5 grid grid-cols-1 items-start gap-2.5 xl:grid-cols-2">
        <section className="rounded-[4px] border border-card-border bg-card p-4">
          <h2 className="text-[13px] font-semibold text-[#1a1a1a]">
            Manual fallback events
          </h2>
          <ul className="mt-3 space-y-2.5">
            {hrFallbackManualEvents.map((event) => (
              <li
                key={`${event.time}-${event.label}`}
                className="flex flex-wrap items-center justify-between gap-2 text-[12.5px]"
              >
                <span className="font-medium text-[#1a1a1a]">
                  {event.time} {event.label}
                </span>
                <PillBadge label={event.badge} tone="warning" />
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-[4px] border border-card-border bg-card p-4">
          <h2 className="text-[13px] font-semibold text-[#1a1a1a]">
            Delayed GHL events
          </h2>
          <ul className="mt-3 space-y-2.5">
            {hrFallbackDelayedEvents.map((event) => (
              <li
                key={`${event.time}-${event.label}`}
                className="flex flex-wrap items-center justify-between gap-2 text-[12.5px]"
              >
                <span className="font-medium text-[#1a1a1a]">
                  {event.time} {event.label}
                </span>
                <PillBadge label={event.badge} tone="warning" />
              </li>
            ))}
          </ul>
          <p className="mt-4 border-t border-card-border pt-3 text-[11.5px] text-muted">
            No duplicate hours are counted. Nothing is replaced silently.
          </p>
        </section>
      </div>
    </>
  );
}
