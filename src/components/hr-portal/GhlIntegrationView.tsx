import { MetricCard } from "@/components/hr-portal/MetricCard";
import { PillBadge } from "@/components/hr-portal/PillBadge";
import { TopBar } from "@/components/hr-portal/TopBar";
import {
  hrGhlEventHistory,
  hrGhlLimits,
  hrGhlMetrics,
} from "@/data/hr-attendance";

export function GhlIntegrationView() {
  return (
    <>
      <TopBar />

      <header className="mb-4 flex flex-wrap items-start justify-between gap-3">
        <h1 className="text-[24px] font-bold uppercase leading-tight tracking-[0.01em] text-[#1f1f1f]">
          GHL Integration Monitoring
        </h1>
        <button
          type="button"
          className="inline-flex h-9 items-center rounded-[4px] border border-card-border bg-card px-3.5 text-[12.5px] font-semibold text-[#1a1a1a] transition-colors hover:bg-white"
        >
          Refresh
        </button>
      </header>

      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 xl:grid-cols-4">
        {hrGhlMetrics.map((metric) => (
          <MetricCard key={metric.label} {...metric} />
        ))}
      </div>

      <div className="mt-2.5 grid grid-cols-1 items-start gap-2.5 xl:grid-cols-[minmax(0,1.55fr)_minmax(260px,1fr)]">
        <section className="overflow-hidden rounded-[4px] border border-card-border bg-card">
          <div className="border-b border-card-border px-4 py-3">
            <h2 className="text-[13px] font-semibold text-[#1a1a1a]">
              Event history
            </h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] border-collapse text-left">
              <thead>
                <tr className="border-b border-card-border">
                  {["Event", "Employee", "Time", "Source", "Processing"].map(
                    (col) => (
                      <th
                        key={col}
                        className="px-4 py-3 text-[10.5px] font-semibold uppercase tracking-[0.08em] text-muted"
                      >
                        {col}
                      </th>
                    ),
                  )}
                </tr>
              </thead>
              <tbody>
                {hrGhlEventHistory.map((row) => (
                  <tr
                    key={`${row.event}-${row.employee}-${row.time}`}
                    className="border-b border-card-border/80 last:border-b-0"
                  >
                    <td className="px-4 py-3.5 text-[13px] font-medium text-[#1a1a1a]">
                      {row.event}
                    </td>
                    <td className="px-4 py-3.5 text-[13px] text-[#1a1a1a]">
                      {row.employee}
                    </td>
                    <td className="px-4 py-3.5 text-[13px] text-[#1a1a1a]">
                      {row.time}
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

        <aside className="rounded-[4px] border border-card-border bg-card p-4">
          <h2 className="text-[13px] font-semibold text-[#1a1a1a]">HR limits</h2>
          <ul className="mt-3 divide-y divide-card-border">
            {hrGhlLimits.map((limit) => (
              <li key={limit} className="py-2.5 text-[12.5px] text-muted">
                {limit}
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </>
  );
}
