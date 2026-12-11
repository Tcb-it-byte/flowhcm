import Link from "next/link";
import { MetricCard } from "@/components/hr-portal/MetricCard";
import { TopBar } from "@/components/hr-portal/TopBar";
import {
  hrAttendanceMetrics,
  hrAttendanceNeedsAttention,
  hrTrackingMix,
} from "@/data/hr-attendance";

const rowBtn =
  "inline-flex h-7 items-center rounded-[4px] border border-card-border bg-white px-2.5 text-[11.5px] font-semibold text-[#1a1a1a] hover:bg-[#fafaf7]";

export function AttendanceOverviewView() {
  const total = hrTrackingMix.reduce((sum, item) => sum + item.count, 0);

  return (
    <>
      <TopBar />

      <header className="mb-4 flex flex-wrap items-start justify-between gap-3">
        <h1 className="text-[24px] font-bold uppercase leading-tight tracking-[0.01em] text-[#1f1f1f]">
          Attendance Overview
        </h1>
        <Link
          href="/hr/attendance/issues"
          className="inline-flex h-9 items-center rounded-[4px] bg-accent px-3.5 text-[12.5px] font-semibold text-[#1a1a1a] transition-colors hover:bg-accent-hover"
        >
          Review issues
        </Link>
      </header>

      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 xl:grid-cols-4">
        {hrAttendanceMetrics.map((metric) => (
          <MetricCard key={metric.label} {...metric} />
        ))}
      </div>

      <div className="mt-2.5 grid grid-cols-1 items-start gap-2.5 lg:grid-cols-[minmax(0,1.45fr)_minmax(260px,1fr)]">
        <section className="rounded-[4px] border border-card-border bg-card p-4">
          <h2 className="text-[13px] font-semibold text-[#1a1a1a]">
            Needs attention
          </h2>
          <ul className="mt-3">
            {hrAttendanceNeedsAttention.map((item) => (
              <li
                key={`${item.name}-${item.issue}`}
                className="flex items-center justify-between gap-3 border-b border-card-border/80 py-2.5 last:border-b-0"
              >
                <div className="min-w-0">
                  <p className="text-[12.5px] font-semibold text-[#1a1a1a]">
                    {item.name}
                  </p>
                  <p className="mt-0.5 text-[12px] text-muted">{item.issue}</p>
                </div>
                <Link href={item.href} className={rowBtn}>
                  Open
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-[4px] border border-card-border bg-card p-4">
          <h2 className="text-[13px] font-semibold text-[#1a1a1a]">
            Tracking mix today
          </h2>
          <div className="mt-4 flex h-3 overflow-hidden rounded-full bg-[#ecece8]">
            {hrTrackingMix.map((item) => (
              <div
                key={item.label}
                style={{
                  width: `${(item.count / total) * 100}%`,
                  backgroundColor: item.color,
                }}
              />
            ))}
          </div>
          <ul className="mt-3 space-y-2">
            {hrTrackingMix.map((item) => (
              <li
                key={item.label}
                className="flex items-center gap-2 text-[12.5px] text-[#1a1a1a]"
              >
                <span
                  className="h-2 w-2 rounded-full"
                  style={{ backgroundColor: item.color }}
                />
                {item.label} {item.count}
              </li>
            ))}
          </ul>
        </section>
      </div>
    </>
  );
}
