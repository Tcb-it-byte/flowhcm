import Link from "next/link";
import { PillBadge, type PillTone } from "@/components/hr-portal/PillBadge";
import { TopBar } from "@/components/hr-portal/TopBar";
import { hrAttendanceExceptions } from "@/data/hr-attendance";

const rowBtn =
  "inline-flex h-7 items-center rounded-[4px] border border-card-border bg-white px-2.5 text-[11.5px] font-semibold text-[#1a1a1a] hover:bg-[#fafaf7]";

function statusTone(status: string): PillTone {
  if (status === "Open") return "warning";
  if (status === "Quarantined") return "warning";
  return "neutral";
}

function exceptionHref(employee: string, status: string) {
  if (status === "Quarantined" || employee.startsWith("ghl-")) {
    return "/hr/attendance/ghl";
  }
  if (employee === "Bilal Raza") return "/hr/attendance/issues/GHL-020";
  if (employee === "Maria Lopez") return "/hr/attendance/issues/GHL-019";
  return "/hr/attendance/daily";
}

export function AttendanceExceptionsView() {
  return (
    <>
      <TopBar />

      <header className="mb-4 flex flex-wrap items-start justify-between gap-3">
        <h1 className="text-[24px] font-bold uppercase leading-tight tracking-[0.01em] text-[#1f1f1f]">
          Attendance Exceptions
        </h1>
      </header>

      <section className="overflow-hidden rounded-[4px] border border-card-border bg-card">
        <div className="border-b border-card-border px-4 py-3">
          <h2 className="text-[13px] font-semibold text-[#1a1a1a]">
            Exceptions
          </h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[860px] border-collapse text-left">
            <thead>
              <tr className="border-b border-card-border">
                {["Type", "Employee", "Date", "Detail", "Status", ""].map(
                  (col, index) => (
                    <th
                      key={`${col}-${index}`}
                      className="px-4 py-3 text-[10.5px] font-semibold uppercase tracking-[0.08em] text-muted"
                    >
                      {col}
                    </th>
                  ),
                )}
              </tr>
            </thead>
            <tbody>
              {hrAttendanceExceptions.map((row) => (
                <tr
                  key={`${row.type}-${row.employee}-${row.date}`}
                  className="border-b border-card-border/80 last:border-b-0"
                >
                  <td className="px-4 py-3.5 text-[13px] font-medium text-[#1a1a1a]">
                    {row.type}
                  </td>
                  <td className="px-4 py-3.5 text-[13px] text-[#1a1a1a]">
                    {row.employee}
                  </td>
                  <td className="px-4 py-3.5 text-[13px] text-[#1a1a1a]">
                    {row.date}
                  </td>
                  <td className="px-4 py-3.5 text-[13px] text-[#1a1a1a]">
                    {row.detail}
                  </td>
                  <td className="px-4 py-3.5">
                    <PillBadge
                      label={row.status}
                      tone={statusTone(row.status)}
                    />
                  </td>
                  <td className="px-4 py-3.5">
                    <Link
                      href={exceptionHref(row.employee, row.status)}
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
      </section>
    </>
  );
}
