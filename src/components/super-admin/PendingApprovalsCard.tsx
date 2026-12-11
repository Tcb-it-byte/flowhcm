import { Suspense } from "react";
import Link from "next/link";
import { rethrowControlFlow } from "@/lib/control-flow";
import { countPendingHrRequests } from "@/server/services/hr";

const approvals = [
  {
    request: "Leave requests",
    pending: 5,
    href: "/super-admin/leave",
    live: false,
  },
  {
    request: "Payroll approval",
    pending: 1,
    href: "/super-admin/payroll/approvals/december-2026",
    live: false,
  },
  {
    request: "HR account requests",
    pending: 0,
    href: "/super-admin/hr/requests",
    live: true,
  },
  {
    request: "Attendance corrections",
    pending: 3,
    href: "/super-admin/attendance",
    live: false,
  },
] as const;

async function HrRequestPendingValue() {
  let count: number | null = null;
  try {
    count = await countPendingHrRequests();
  } catch (error) {
    rethrowControlFlow(error);
  }
  return <>{count ?? "—"}</>;
}

export function PendingApprovalsCard() {
  return (
    <section className="flex h-full flex-col rounded-[4px] border border-card-border bg-card p-4">
      <h2 className="text-[13px] font-semibold text-[#1a1a1a]">Pending Approvals</h2>

      <div className="mt-3.5">
        <div className="grid grid-cols-[1fr_56px_56px] gap-x-3 border-b border-card-border pb-2 text-[10.5px] font-semibold uppercase tracking-[0.06em] text-muted">
          <span>Request</span>
          <span className="text-right">Pending</span>
          <span className="text-right">Action</span>
        </div>

        <ul>
          {approvals.map((row) => (
            <li
              key={row.request}
              className="grid grid-cols-[1fr_56px_56px] items-center gap-x-3 border-b border-card-border/80 py-2.5 last:border-b-0"
            >
              <span className="text-[12.5px] font-medium text-[#1a1a1a]">
                {row.request}
              </span>
              <span className="text-right text-[12.5px] tabular-nums text-[#1a1a1a]">
                {row.live ? (
                  <Suspense fallback={<span className="text-muted-light">…</span>}>
                    <HrRequestPendingValue />
                  </Suspense>
                ) : (
                  row.pending
                )}
              </span>
              <Link
                href={row.href}
                className="text-right text-[12.5px] font-semibold text-accent hover:text-accent-hover"
              >
                Review
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
