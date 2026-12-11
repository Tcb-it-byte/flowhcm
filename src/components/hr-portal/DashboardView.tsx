import Link from "next/link";
import { AttendanceOverviewCard } from "@/components/hr-portal/AttendanceOverviewCard";
import { MetricCard } from "@/components/hr-portal/MetricCard";
import { PendingTasksCard } from "@/components/hr-portal/PendingTasksCard";
import { RecentActivityCard } from "@/components/hr-portal/RecentActivityCard";
import { TopBar } from "@/components/hr-portal/TopBar";
import {
  hrMetrics,
  hrPortalProfile,
  hrQuickActions,
} from "@/data/hr-portal";

export function DashboardView() {
  return (
    <>
      <TopBar />

      <header className="mb-4">
        <h1 className="text-[24px] font-bold uppercase leading-tight tracking-[0.01em] text-[#1f1f1f]">
          {hrPortalProfile.greeting}
        </h1>
        <p className="mt-1.5 text-[12.5px] text-muted">
          {hrPortalProfile.workspaceLine}
        </p>
      </header>

      <div className="mb-3 flex flex-wrap gap-2">
        {hrQuickActions.map((action) => (
          <Link
            key={action.label}
            href={action.href}
            className={`inline-flex h-8 items-center rounded-[4px] px-3 text-[12px] font-semibold transition-colors ${
              action.primary
                ? "bg-accent text-[#1a1a1a] hover:bg-accent-hover"
                : "border border-card-border bg-card text-[#1a1a1a] hover:bg-white"
            }`}
          >
            {action.label}
          </Link>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 xl:grid-cols-4">
        {hrMetrics.map((metric) => (
          <MetricCard key={metric.label} {...metric} />
        ))}
      </div>

      <div className="mt-2.5 grid grid-cols-1 items-stretch gap-2.5 lg:grid-cols-[minmax(0,1.55fr)_minmax(280px,1fr)]">
        <AttendanceOverviewCard />
        <PendingTasksCard />
      </div>

      <div className="mt-2.5 pb-2">
        <RecentActivityCard />
      </div>
    </>
  );
}
