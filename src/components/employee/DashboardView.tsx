import { AnnouncementsCard } from "@/components/employee/AnnouncementsCard";
import { DashboardLowerSection } from "@/components/employee/DashboardLowerSection";
import { MetricCard } from "@/components/employee/MetricCard";
import { QuickActionsCard } from "@/components/employee/QuickActionsCard";
import { TodayAttendanceCard } from "@/components/employee/TodayAttendanceCard";
import { TopBar } from "@/components/employee/TopBar";
import {
  employeeDashboardProfile,
  employeeMetrics,
} from "@/data/employee-dashboard";

export function DashboardView() {
  return (
    <>
      <div id="employee-dashboard-top">
        <TopBar />
      </div>

      <header className="mb-5">
        <h1 className="text-[24px] font-bold uppercase leading-tight tracking-[0.01em] text-[#1f1f1f]">
          {employeeDashboardProfile.greeting}
        </h1>
        <p className="mt-1.5 text-[12.5px] text-muted">
          {employeeDashboardProfile.workspaceLine}
        </p>
      </header>

      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 xl:grid-cols-4">
        {employeeMetrics.map((metric) => (
          <MetricCard key={metric.label} {...metric} />
        ))}
      </div>

      <div className="mt-2.5 grid grid-cols-1 items-stretch gap-2.5 lg:grid-cols-[minmax(0,1.55fr)_minmax(280px,1fr)]">
        <TodayAttendanceCard />

        <div className="flex flex-col gap-2.5">
          <QuickActionsCard />
          <AnnouncementsCard />
        </div>
      </div>

      <DashboardLowerSection />
    </>
  );
}
