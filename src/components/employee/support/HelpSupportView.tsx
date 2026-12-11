import Link from "next/link";
import { PageHeading } from "@/components/employee/PageHeading";
import { TopBar } from "@/components/employee/TopBar";
import {
  supportStatusFlow,
  supportTickets,
  supportTicketStatusStyles,
} from "@/data/employee-support";

export function HelpSupportView() {
  return (
    <>
      <TopBar page="Help & Support" />
      <PageHeading
        title="Help & Support"
        actions={
          <Link
            href="/employee/support/new"
            className="inline-flex h-9 items-center justify-center rounded-[4px] bg-accent px-3.5 text-[12.5px] font-semibold text-[#1a1a1a] transition-colors hover:bg-accent-hover"
          >
            New request
          </Link>
        }
      />

      <section className="rounded-[4px] border border-card-border bg-card">
        <div className="border-b border-card-border px-5 py-4">
          <h2 className="text-[13px] font-semibold text-[#1a1a1a]">
            My requests
          </h2>
        </div>

        <div className="overflow-x-auto px-5">
          <table className="w-full min-w-[760px] text-left">
            <thead>
              <tr className="border-b border-card-border text-[10.5px] font-semibold uppercase tracking-[0.06em] text-muted">
                <th className="py-3 pr-3 font-semibold">Ticket</th>
                <th className="py-3 pr-3 font-semibold">Subject</th>
                <th className="py-3 pr-3 font-semibold">Category</th>
                <th className="py-3 pr-3 font-semibold">Status</th>
                <th className="py-3 pr-3 font-semibold">Last update</th>
                <th className="py-3 font-semibold">Action</th>
              </tr>
            </thead>
            <tbody>
              {supportTickets.map((row) => (
                <tr
                  key={row.id}
                  className="border-b border-card-border last:border-b-0"
                >
                  <td className="py-3 pr-3 text-[13px] font-medium text-[#1a1a1a]">
                    {row.id}
                  </td>
                  <td className="py-3 pr-3 text-[13px] text-[#1a1a1a]">
                    {row.subject}
                  </td>
                  <td className="py-3 pr-3 text-[13px] text-[#1a1a1a]">
                    {row.category}
                  </td>
                  <td className="py-3 pr-3">
                    <span
                      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${supportTicketStatusStyles[row.status]}`}
                    >
                      {row.status}
                    </span>
                  </td>
                  <td className="py-3 pr-3 text-[13px] text-[#1a1a1a]">
                    {row.lastUpdate}
                  </td>
                  <td className="py-3">
                    <Link
                      href={`/employee/support/${row.id}`}
                      className="inline-flex h-8 items-center justify-center rounded-[4px] border border-[#1a1a1a] bg-card px-3 text-[12px] font-semibold text-[#1a1a1a] transition-colors hover:bg-[#fafaf7]"
                    >
                      View
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="mt-2.5 rounded-[4px] border border-card-border bg-card px-5 py-4">
        <h2 className="text-[13px] font-semibold text-[#1a1a1a]">Status flow</h2>
        <p className="mt-2 text-[13px] text-[#1a1a1a]">{supportStatusFlow}</p>
      </section>
    </>
  );
}
