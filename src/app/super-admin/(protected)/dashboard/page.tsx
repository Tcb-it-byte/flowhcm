import { Suspense } from "react";
import { AttendanceCard } from "@/components/super-admin/AttendanceCard";
import { HeadcountCard } from "@/components/super-admin/HeadcountCard";
import { Header } from "@/components/super-admin/Header";
import { KpiCard } from "@/components/super-admin/KpiCard";
import { PayrollOverviewCard } from "@/components/super-admin/PayrollOverviewCard";
import { PendingApprovalsCard } from "@/components/super-admin/PendingApprovalsCard";
import { RecentActivityCard } from "@/components/super-admin/RecentActivityCard";

const primaryKpis = [
  { label: "Total Employees", value: 48, hint: "Illustrative values" },
  { label: "Present Today", value: 38, hint: "79.2% of scheduled" },
  { label: "Absent Today", value: 6, hint: "Excludes approved leave" },
  { label: "On Leave Today", value: 4, hint: "Approved leave" },
] as const;

const secondaryKpis = [
  { label: "Active HR Accounts", value: 2 },
  { label: "Pending Leave", value: 5 },
  { label: "Payroll Approvals", value: 1 },
  { label: "On Probation", value: 7 },
  { label: "Joining This Month", value: 3 },
  { label: "Attendance Exceptions", value: 3 },
] as const;

export default function SuperAdminDashboardPage() {
  return (
    <>
      <Suspense
        fallback={
          <div className="mb-1 h-14 animate-pulse rounded-[4px] bg-[#e7e5dc]" />
        }
      >
        <Header />
      </Suspense>

      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 xl:grid-cols-4">
        {primaryKpis.map((kpi) => (
          <KpiCard key={kpi.label} label={kpi.label} value={kpi.value} hint={kpi.hint} />
        ))}
      </div>

      <div className="mt-2.5 grid grid-cols-2 gap-2.5 md:grid-cols-3 xl:grid-cols-6">
        {secondaryKpis.map((kpi) => (
          <KpiCard key={kpi.label} label={kpi.label} value={kpi.value} compact />
        ))}
      </div>

      <div className="mt-2.5 grid grid-cols-1 items-stretch gap-2.5 lg:grid-cols-3">
        <AttendanceCard />
        <PendingApprovalsCard />
        <PayrollOverviewCard />
      </div>

      <div className="mt-2.5 grid grid-cols-1 items-stretch gap-2.5 pb-2 lg:grid-cols-[1.45fr_1fr]">
        <HeadcountCard />
        <RecentActivityCard />
      </div>
    </>
  );
}
