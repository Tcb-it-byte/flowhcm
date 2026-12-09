import { StatCardWithHint } from "@/components/shared/StatCardWithHint";
import {
  employeeDeductions,
  employeePerformanceKpis,
  idleTimeByDay,
  punctualityClockIns,
} from "@/data/performance";

function ResultBadge({ result }: { result: "On time" | "Late" }) {
  const onTime = result === "On time";
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
        onTime
          ? "bg-[#e8f5e9] text-[#2e7d32]"
          : "bg-[#f3ecd0] text-[#7a6b1a]"
      }`}
    >
      {result}
    </span>
  );
}

function OutcomeBadge({ outcome }: { outcome: "Applied" | "Waived" }) {
  const waived = outcome === "Waived";
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
        waived
          ? "bg-[#e8f5e9] text-[#2e7d32]"
          : "bg-[#ececec] text-[#616161]"
      }`}
    >
      {outcome}
    </span>
  );
}

export function PerformanceDeductionsPanel() {
  return (
    <>
      <div className="grid grid-cols-2 gap-2.5 lg:grid-cols-5">
        {employeePerformanceKpis.map((kpi) => (
          <StatCardWithHint
            key={kpi.label}
            label={kpi.label}
            value={kpi.value}
            hint={kpi.hint}
          />
        ))}
      </div>

      <div className="mt-2.5 grid grid-cols-1 gap-3 xl:grid-cols-[minmax(0,1.7fr)_minmax(240px,0.9fr)]">
        <section className="rounded-[4px] border border-card-border bg-card px-5 py-4">
          <h2 className="text-[12px] font-bold uppercase tracking-[0.06em] text-[#1a1a1a]">
            Punctuality: Clock-ins
          </h2>
          <div className="mt-3 overflow-x-auto">
            <table className="w-full min-w-[720px] border-collapse text-left">
              <thead>
                <tr className="border-b border-card-border">
                  {[
                    "Date",
                    "Scheduled",
                    "Clock-in",
                    "Variance",
                    "Break",
                    "Check-out",
                    "Net Hours",
                    "Result",
                  ].map((col) => (
                    <th
                      key={col}
                      className="py-2.5 pr-3 text-[10.5px] font-semibold uppercase tracking-[0.08em] text-muted last:pr-0"
                    >
                      {col}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {punctualityClockIns.map((row) => (
                  <tr
                    key={row.date}
                    className="border-b border-card-border/80 last:border-b-0"
                  >
                    <td className="py-3 pr-3 text-[13px] text-[#1a1a1a]">
                      {row.date}
                    </td>
                    <td className="py-3 pr-3 text-[13px] text-[#1a1a1a]">
                      {row.scheduled}
                    </td>
                    <td className="py-3 pr-3 text-[13px] text-[#1a1a1a]">
                      {row.clockIn}
                    </td>
                    <td className="py-3 pr-3 text-[13px] text-[#1a1a1a]">
                      {row.variance}
                    </td>
                    <td className="py-3 pr-3 text-[13px] text-[#1a1a1a]">
                      {row.breakDuration}
                    </td>
                    <td className="py-3 pr-3 text-[13px] text-[#1a1a1a]">
                      {row.checkOut}
                    </td>
                    <td className="py-3 pr-3 text-[13px] text-[#1a1a1a]">
                      {row.netHours}
                    </td>
                    <td className="py-3">
                      <ResultBadge result={row.result} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-[12px] text-muted-light">
            Sample data. Grace period comes from Attendance Policies.
          </p>
        </section>

        <section className="rounded-[4px] border border-card-border bg-card px-5 py-4">
          <h2 className="text-[12px] font-bold uppercase tracking-[0.06em] text-[#1a1a1a]">
            Idle Time By Day
          </h2>
          <div className="mt-4 space-y-3">
            {idleTimeByDay.map((row) => (
              <div key={row.date}>
                <div className="mb-1 flex items-center justify-between gap-2 text-[12px]">
                  <span className="font-medium text-[#1a1a1a]">{row.date}</span>
                  <span className="text-muted">{row.label}</span>
                </div>
                <div className="h-2.5 overflow-hidden rounded-full bg-[#f3ecd0]">
                  <div
                    className="h-full rounded-full bg-accent"
                    style={{ width: row.width }}
                  />
                </div>
              </div>
            ))}
          </div>
          <p className="mt-4 text-[12px] text-muted-light">
            Idle time is measured from the Employee portal.
          </p>
        </section>
      </div>

      <section className="mt-2.5 rounded-[4px] border border-card-border bg-card px-5 py-4">
        <h2 className="text-[12px] font-bold uppercase tracking-[0.06em] text-[#1a1a1a]">
          Deductions: Applied and Waived
        </h2>
        <div className="mt-3 overflow-x-auto">
          <table className="w-full min-w-[720px] border-collapse text-left">
            <thead>
              <tr className="border-b border-card-border">
                {[
                  "Date",
                  "Reason",
                  "Amount",
                  "Outcome",
                  "Decided By",
                  "Waiver Reason",
                ].map((col) => (
                  <th
                    key={col}
                    className="py-2.5 pr-4 text-[10.5px] font-semibold uppercase tracking-[0.08em] text-muted last:pr-0"
                  >
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {employeeDeductions.map((row) => (
                <tr
                  key={`${row.date}-${row.reason}`}
                  className="border-b border-card-border/80 last:border-b-0"
                >
                  <td className="py-3.5 pr-4 text-[13px] text-[#1a1a1a]">
                    {row.date}
                  </td>
                  <td className="py-3.5 pr-4 text-[13px] text-[#1a1a1a]">
                    {row.reason}
                  </td>
                  <td className="py-3.5 pr-4 text-[13px] text-[#1a1a1a]">
                    {row.amount}
                  </td>
                  <td className="py-3.5 pr-4">
                    <OutcomeBadge outcome={row.outcome} />
                  </td>
                  <td className="py-3.5 pr-4 text-[13px] text-[#1a1a1a]">
                    {row.decidedBy}
                  </td>
                  <td className="py-3.5 text-[13px] text-[#1a1a1a]">
                    {row.waiverReason ?? "—"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-[12px] text-muted-light">
          Waivers need a reason and are written to the audit log.
        </p>
      </section>
    </>
  );
}
