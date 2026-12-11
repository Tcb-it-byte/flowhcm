import Link from "next/link";
import { StatusBadge } from "@/components/hr-portal/StatusBadge";
import { TopBar } from "@/components/hr-portal/TopBar";
import { hrDesignations } from "@/data/hr-portal";

export function DesignationsView() {
  return (
    <>
      <TopBar />

      <header className="mb-4 flex flex-wrap items-start justify-between gap-3">
        <h1 className="text-[24px] font-bold uppercase leading-tight tracking-[0.01em] text-[#1f1f1f]">
          Designations
        </h1>
        <button
          type="button"
          className="inline-flex h-9 items-center rounded-[4px] bg-accent px-3.5 text-[12.5px] font-semibold text-[#1a1a1a] transition-colors hover:bg-accent-hover"
        >
          Request new designation
        </button>
      </header>

      <div className="grid grid-cols-1 items-start gap-2.5 xl:grid-cols-[minmax(0,1fr)_260px]">
        <section className="overflow-hidden rounded-[4px] border border-card-border bg-card">
          <div className="border-b border-card-border px-4 py-3">
            <h2 className="text-[13px] font-semibold text-[#1a1a1a]">
              All designations
            </h2>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[720px] border-collapse text-left">
              <thead>
                <tr className="border-b border-card-border">
                  {[
                    "Designation",
                    "Department",
                    "Employees",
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
                {hrDesignations.map((item) => (
                  <tr
                    key={item.id}
                    className="border-b border-card-border/80 last:border-b-0"
                  >
                    <td className="px-4 py-3.5 text-[13px] font-semibold text-[#1a1a1a]">
                      {item.name}
                    </td>
                    <td className="px-4 py-3.5 text-[13px] text-[#1a1a1a]">
                      {item.department}
                    </td>
                    <td className="px-4 py-3.5 text-[13px] tabular-nums text-[#1a1a1a]">
                      {item.employees}
                    </td>
                    <td className="px-4 py-3.5">
                      <StatusBadge status={item.status} />
                    </td>
                    <td className="px-4 py-3.5">
                      <div className="flex flex-col items-start gap-1">
                        <Link
                          href={`/hr/employees?designation=${encodeURIComponent(item.name)}`}
                          className="inline-flex h-8 items-center rounded-[4px] border border-card-border bg-white px-2.5 text-[11.5px] font-semibold text-[#1a1a1a] hover:bg-[#fafaf7]"
                        >
                          View employees
                        </Link>
                        <button
                          type="button"
                          className="inline-flex h-7 items-center rounded-[4px] border border-card-border bg-white px-2.5 text-[11.5px] font-semibold text-[#1a1a1a] hover:bg-[#fafaf7]"
                        >
                          Edit
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <aside className="rounded-[4px] border border-card-border bg-card p-4">
          <h2 className="text-[13px] font-semibold text-[#1a1a1a]">Notes</h2>
          <ul className="mt-3 divide-y divide-card-border">
            {[
              "Linked to a department",
              "New designations are requested",
              "Edits limited to permitted records",
            ].map((note) => (
              <li key={note} className="py-2.5 text-[12.5px] text-muted">
                {note}
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </>
  );
}
