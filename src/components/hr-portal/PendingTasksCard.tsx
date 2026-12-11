import Link from "next/link";
import { hrPendingTasks } from "@/data/hr-portal";

export function PendingTasksCard() {
  return (
    <section className="flex h-full flex-col rounded-[4px] border border-card-border bg-card p-4">
      <h2 className="text-[13px] font-semibold text-[#1a1a1a]">Pending tasks</h2>

      <ul className="mt-3.5">
        {hrPendingTasks.map((task) => (
          <li
            key={task.label}
            className="flex items-center justify-between gap-3 border-b border-card-border/80 py-2.5 last:border-b-0"
          >
            <div className="min-w-0">
              <p className="text-[12.5px] font-medium text-[#1a1a1a]">
                {task.label}
              </p>
              <p className="mt-0.5 text-[11.5px] text-muted">
                {task.count} pending
              </p>
            </div>
            <Link
              href={task.href}
              className="shrink-0 text-[12.5px] font-semibold text-accent hover:text-accent-hover"
            >
              Review
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
