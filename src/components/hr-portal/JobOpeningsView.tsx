import Link from "next/link";
import { PillBadge } from "@/components/hr-portal/PillBadge";
import { TopBar } from "@/components/hr-portal/TopBar";
import { hrJobOpenings } from "@/data/hr-recruitment";

const rowBtn =
  "inline-flex h-7 items-center rounded-[4px] border border-card-border bg-white px-2.5 text-[11.5px] font-semibold text-[#1a1a1a] hover:bg-[#fafaf7]";

export function JobOpeningsView() {
  return (
    <>
      <TopBar />

      <header className="mb-4 flex flex-wrap items-start justify-between gap-3">
        <h1 className="text-[24px] font-bold uppercase leading-tight tracking-[0.01em] text-[#1f1f1f]">
          Job Openings
        </h1>
        <Link
          href="/hr/recruitment/jobs/new"
          className="inline-flex h-9 items-center rounded-[4px] bg-accent px-3.5 text-[12.5px] font-semibold text-[#1a1a1a] transition-colors hover:bg-accent-hover"
        >
          New job opening
        </Link>
      </header>

      <section className="overflow-hidden rounded-[4px] border border-card-border bg-card">
        <div className="border-b border-card-border px-4 py-3">
          <h2 className="text-[13px] font-semibold text-[#1a1a1a]">Positions</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[980px] border-collapse text-left">
            <thead>
              <tr className="border-b border-card-border">
                {[
                  "Job title",
                  "Department",
                  "Type",
                  "Vacancies",
                  "Deadline",
                  "Applicants",
                  "Status",
                  "Actions",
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
              {hrJobOpenings.map((job) => (
                <tr
                  key={job.id}
                  className="border-b border-card-border/80 last:border-b-0"
                >
                  <td className="px-4 py-3.5 text-[13px] font-semibold text-[#1a1a1a]">
                    {job.title}
                  </td>
                  <td className="px-4 py-3.5 text-[13px] text-[#1a1a1a]">
                    {job.department}
                  </td>
                  <td className="px-4 py-3.5 text-[13px] text-[#1a1a1a]">
                    {job.type}
                  </td>
                  <td className="px-4 py-3.5 text-[13px] tabular-nums text-[#1a1a1a]">
                    {job.vacancies}
                  </td>
                  <td className="px-4 py-3.5 text-[13px] text-[#1a1a1a]">
                    {job.deadline}
                  </td>
                  <td className="px-4 py-3.5">
                    <PillBadge label={String(job.applicants)} tone="neutral" />
                  </td>
                  <td className="px-4 py-3.5">
                    <PillBadge
                      label={job.status}
                      tone={job.status === "Open" ? "success" : "neutral"}
                    />
                  </td>
                  <td className="px-4 py-3.5">
                    <div className="flex flex-wrap gap-1.5">
                      <button type="button" className={rowBtn}>
                        View
                      </button>
                      {job.status === "Open" ? (
                        <button type="button" className={rowBtn}>
                          Edit
                        </button>
                      ) : null}
                    </div>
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
