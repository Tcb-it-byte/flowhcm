import { MetricCard } from "@/components/hr-portal/MetricCard";
import { PillBadge, type PillTone } from "@/components/hr-portal/PillBadge";
import { TopBar } from "@/components/hr-portal/TopBar";
import { hrTimesheetDetail } from "@/data/hr-timesheets";

const outlineBtn =
  "inline-flex h-9 items-center rounded-[4px] border border-card-border bg-card px-3.5 text-[12.5px] font-semibold text-[#1a1a1a] transition-colors hover:bg-white";
const primaryBtn =
  "inline-flex h-9 items-center rounded-[4px] bg-accent px-3.5 text-[12.5px] font-semibold text-[#1a1a1a] transition-colors hover:bg-accent-hover";

function statusTone(status: string): PillTone {
  if (status === "Approved") return "success";
  if (status === "Missing") return "danger";
  return "warning";
}

export function TimesheetDetailView() {
  const detail = hrTimesheetDetail;

  return (
    <>
      <TopBar />

      <header className="mb-4 flex flex-wrap items-start justify-between gap-3">
        <h1 className="text-[24px] font-bold uppercase leading-tight tracking-[0.01em] text-[#1f1f1f]">
          {detail.title}
        </h1>
        <div className="flex flex-wrap items-center gap-2">
          <button type="button" className={outlineBtn}>
            Flag incomplete
          </button>
          <button type="button" className={outlineBtn}>
            Approve corrections
          </button>
          <button type="button" className={primaryBtn}>
            Mark reviewed
          </button>
        </div>
      </header>

      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 xl:grid-cols-4">
        {detail.metrics.map((metric) => (
          <MetricCard key={metric.label} {...metric} />
        ))}
      </div>

      <div className="mt-2.5 grid grid-cols-1 items-start gap-2.5 xl:grid-cols-[minmax(0,1.55fr)_minmax(260px,1fr)]">
        <section className="overflow-hidden rounded-[4px] border border-card-border bg-card">
          <div className="border-b border-card-border px-4 py-3">
            <h2 className="text-[13px] font-semibold text-[#1a1a1a]">
              Daily hours
            </h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[720px] border-collapse text-left">
              <thead>
                <tr className="border-b border-card-border">
                  {[
                    "Date",
                    "Start / End",
                    "Break",
                    "Net",
                    "Source",
                    "Idle",
                    "Status",
                  ].map((col) => (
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
                {detail.days.map((row) => (
                  <tr
                    key={row.date}
                    className="border-b border-card-border/80 last:border-b-0"
                  >
                    <td className="px-4 py-3.5 text-[13px] font-medium text-[#1a1a1a]">
                      {row.date}
                    </td>
                    <td className="px-4 py-3.5 text-[13px] text-[#1a1a1a]">
                      {row.startEnd}
                    </td>
                    <td className="px-4 py-3.5 text-[13px] text-[#1a1a1a]">
                      {row.break}
                    </td>
                    <td className="px-4 py-3.5 text-[13px] text-[#1a1a1a]">
                      {row.net}
                    </td>
                    <td className="px-4 py-3.5 text-[13px] text-[#1a1a1a]">
                      {row.source}
                    </td>
                    <td className="px-4 py-3.5 text-[13px] text-[#1a1a1a]">
                      {row.idle}
                    </td>
                    <td className="px-4 py-3.5">
                      <PillBadge
                        label={row.status}
                        tone={statusTone(row.status)}
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <div className="space-y-2.5">
          <section className="rounded-[4px] border border-card-border bg-card p-4">
            <h2 className="text-[13px] font-semibold text-[#1a1a1a]">
              Missing attendance
            </h2>
            <ul className="mt-3 space-y-2">
              {detail.missingAttendance.map((item) => (
                <li key={item} className="text-[12.5px] text-[#1a1a1a]">
                  {item}
                </li>
              ))}
            </ul>
          </section>

          <section className="rounded-[4px] border border-card-border bg-card p-4">
            <h2 className="text-[13px] font-semibold text-[#1a1a1a]">
              HR notes
            </h2>
            <textarea
              className="mt-3 min-h-[120px] w-full rounded-[4px] border border-card-border bg-white px-3 py-2 text-[12.5px] text-[#1a1a1a] outline-none placeholder:text-muted-light focus:border-accent"
              placeholder="Add a note"
            />
          </section>
        </div>
      </div>
    </>
  );
}
