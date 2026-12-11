import Link from "next/link";
import { PillBadge, type PillTone } from "@/components/hr-portal/PillBadge";
import { TopBar } from "@/components/hr-portal/TopBar";
import { hrTimesheetCorrections } from "@/data/hr-timesheets";

const rowBtn =
  "inline-flex h-7 items-center rounded-[4px] border border-card-border bg-white px-2.5 text-[11.5px] font-semibold text-[#1a1a1a] hover:bg-[#fafaf7]";

function statusTone(status: string): PillTone {
  if (status === "Approved") return "success";
  if (status === "Pending") return "warning";
  return "neutral";
}

export function TimesheetCorrectionsView() {
  return (
    <>
      <TopBar />

      <header className="mb-4">
        <h1 className="text-[24px] font-bold uppercase leading-tight tracking-[0.01em] text-[#1f1f1f]">
          Timesheet Corrections
        </h1>
      </header>

      <section className="overflow-hidden rounded-[4px] border border-card-border bg-card">
        <div className="border-b border-card-border px-4 py-3">
          <h2 className="text-[13px] font-semibold text-[#1a1a1a]">Requests</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[860px] border-collapse text-left">
            <thead>
              <tr className="border-b border-card-border">
                {[
                  "ID",
                  "Employee",
                  "Date",
                  "Existing",
                  "Requested",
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
              {hrTimesheetCorrections.map((row) => (
                <tr
                  key={row.id}
                  className="border-b border-card-border/80 last:border-b-0"
                >
                  <td className="px-4 py-3.5 text-[13px] font-semibold text-[#1a1a1a]">
                    {row.id}
                  </td>
                  <td className="px-4 py-3.5 text-[13px] text-[#1a1a1a]">
                    {row.employee}
                  </td>
                  <td className="px-4 py-3.5 text-[13px] text-[#1a1a1a]">
                    {row.date}
                  </td>
                  <td className="px-4 py-3.5 text-[13px] text-[#1a1a1a]">
                    {row.existing}
                  </td>
                  <td className="px-4 py-3.5 text-[13px] text-[#1a1a1a]">
                    {row.requested}
                  </td>
                  <td className="px-4 py-3.5">
                    <PillBadge
                      label={row.status}
                      tone={statusTone(row.status)}
                    />
                  </td>
                  <td className="px-4 py-3.5">
                    <Link
                      href={`/hr/attendance/corrections/${row.id}`}
                      className={rowBtn}
                    >
                      {row.status === "Pending" ? "Review" : "View"}
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}
