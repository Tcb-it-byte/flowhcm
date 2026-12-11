import Link from "next/link";
import { employeeQuickActions } from "@/data/employee-dashboard";

export function QuickActionsCard() {
  return (
    <section className="rounded-[4px] border border-card-border bg-card px-5 py-4">
      <h2 className="text-[13px] font-semibold text-[#1a1a1a]">Quick actions</h2>

      <div className="mt-3.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
        {employeeQuickActions.map((action) => (
          <Link
            key={action.href}
            href={action.href}
            className="inline-flex h-10 items-center justify-center rounded-[4px] border border-[#1a1a1a] bg-card px-3 text-center text-[12.5px] font-semibold text-[#1a1a1a] transition-colors hover:bg-[#fafaf7]"
          >
            {action.label}
          </Link>
        ))}
      </div>
    </section>
  );
}
