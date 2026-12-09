import Link from "next/link";
import { StatCardWithHint } from "@/components/shared/StatCardWithHint";
import {
  callerPerformance,
  punctualityRulesNote,
  teamPunctualityKpis,
} from "@/data/performance";

export function PunctualityIdlePanel() {
  return (
    <>
      <div className="grid grid-cols-2 gap-2.5 lg:grid-cols-5">
        {teamPunctualityKpis.map((kpi) => (
          <StatCardWithHint
            key={kpi.label}
            label={kpi.label}
            value={kpi.value}
            hint={kpi.hint}
          />
        ))}
      </div>

      <section className="mt-2.5 rounded-[4px] border border-card-border bg-card px-5 py-4">
        <h2 className="text-[12px] font-bold uppercase tracking-[0.06em] text-[#1a1a1a]">
          Caller Performance
        </h2>
        <div className="mt-3 overflow-x-auto">
          <table className="w-full min-w-[760px] border-collapse text-left">
            <thead>
              <tr className="border-b border-card-border">
                {[
                  "Employee",
                  "Role",
                  "On-time %",
                  "Late Days",
                  "Avg Idle / Day",
                  "Applied",
                  "Waived",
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
              {callerPerformance.map((row) => (
                <tr
                  key={row.employeeId}
                  className="border-b border-card-border/80 last:border-b-0"
                >
                  <td className="py-3.5 pr-4 text-[13px] font-semibold text-[#1a1a1a]">
                    <Link
                      href={`/super-admin/employees/${row.employeeId}`}
                      className="hover:text-accent"
                    >
                      {row.employee}
                    </Link>
                  </td>
                  <td className="py-3.5 pr-4 text-[13px] text-[#1a1a1a]">
                    {row.role}
                  </td>
                  <td className="py-3.5 pr-4 text-[13px] text-[#1a1a1a]">
                    {row.onTime}
                  </td>
                  <td className="py-3.5 pr-4 text-[13px] text-[#1a1a1a]">
                    {row.lateDays}
                  </td>
                  <td className="py-3.5 pr-4 text-[13px] text-[#1a1a1a]">
                    {row.avgIdle}
                  </td>
                  <td className="py-3.5 pr-4 text-[13px] text-[#1a1a1a]">
                    {row.applied}
                  </td>
                  <td className="py-3.5 text-[13px] text-[#1a1a1a]">
                    {row.waived}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-[12px] text-muted-light">
          Built from sign-in, break and sign-out events. The employee sees the
          same figures in their own portal. Click a row to open the profile.
        </p>
      </section>

      <section className="mt-2.5 rounded-[4px] border border-card-border bg-card px-5 py-4">
        <h2 className="text-[12px] font-bold uppercase tracking-[0.06em] text-[#1a1a1a]">
          Rules (Set in Attendance Policies)
        </h2>
        <p className="mt-3 text-[13px] text-muted">{punctualityRulesNote}</p>
      </section>
    </>
  );
}