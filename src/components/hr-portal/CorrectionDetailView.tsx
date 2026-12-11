import Link from "next/link";
import { TopBar } from "@/components/hr-portal/TopBar";
import { hrCorrectionDetail } from "@/data/hr-attendance";

const outlineBtn =
  "inline-flex h-9 items-center rounded-[4px] border border-card-border bg-card px-3.5 text-[12.5px] font-semibold text-[#1a1a1a] transition-colors hover:bg-white";
const primaryBtn =
  "inline-flex h-9 items-center rounded-[4px] bg-accent px-3.5 text-[12.5px] font-semibold text-[#1a1a1a] transition-colors hover:bg-accent-hover";

export function CorrectionDetailView() {
  const correction = hrCorrectionDetail;

  return (
    <>
      <TopBar />

      <header className="mb-4">
        <h1 className="text-[24px] font-bold uppercase leading-tight tracking-[0.01em] text-[#1f1f1f]">
          Correction {correction.id}
        </h1>
      </header>

      <section className="overflow-hidden rounded-[4px] border border-card-border bg-card">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-card-border px-4 py-3">
          <h2 className="text-[13px] font-semibold text-[#1a1a1a]">
            Original, requested, approved
          </h2>
          <div className="flex flex-wrap items-center gap-2">
            <button type="button" className={outlineBtn}>
              Escalate
            </button>
            <Link href="/hr/attendance/corrections" className={outlineBtn}>
              Back
            </Link>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] border-collapse text-left">
            <thead>
              <tr className="border-b border-card-border">
                {["Field", "Original", "Requested", "Approved"].map((col) => (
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
              {correction.comparison.map((row) => (
                <tr
                  key={row.field}
                  className="border-b border-card-border/80 last:border-b-0"
                >
                  <td className="px-4 py-3.5 text-[13px] font-medium text-[#1a1a1a]">
                    {row.field}
                  </td>
                  <td className="px-4 py-3.5 text-[13px] text-[#1a1a1a]">
                    {row.original}
                  </td>
                  <td className="px-4 py-3.5 text-[13px] text-[#1a1a1a]">
                    {row.requested}
                  </td>
                  <td className="px-4 py-3.5 text-[13px] text-muted">
                    {row.approved}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <div className="mt-2.5 grid grid-cols-1 items-start gap-2.5 xl:grid-cols-2">
        <section className="rounded-[4px] border border-card-border bg-card p-4">
          <h2 className="text-[13px] font-semibold text-[#1a1a1a]">Details</h2>
          <dl className="mt-3 space-y-2.5 text-[12.5px]">
            {correction.details.map((row) => (
              <div
                key={row.label}
                className="flex items-start justify-between gap-3"
              >
                <dt className="text-muted">{row.label}</dt>
                <dd className="text-right font-semibold text-[#1a1a1a]">
                  {row.value}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="rounded-[4px] border border-card-border bg-card p-4">
          <h2 className="text-[13px] font-semibold text-[#1a1a1a]">Decision</h2>
          <textarea
            className="mt-3 min-h-[100px] w-full rounded-[4px] border border-card-border bg-white px-3 py-2 text-[12.5px] text-[#1a1a1a] outline-none placeholder:text-muted-light focus:border-accent"
            placeholder="Decision reason (required)"
          />
          <div className="mt-3 flex flex-wrap gap-2">
            <button type="button" className={primaryBtn}>
              Approve
            </button>
            <button type="button" className={outlineBtn}>
              Reject
            </button>
          </div>
          <p className="mt-4 border-t border-card-border pt-3 text-[11.5px] text-muted">
            Original, requested and approved values are all kept in audit
            history.
          </p>
        </section>
      </div>
    </>
  );
}
