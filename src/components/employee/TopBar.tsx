import { ReactNode } from "react";
import { Bell } from "lucide-react";
import { employeeDashboardProfile } from "@/data/employee-dashboard";

type TopBarProps = {
  section?: string;
  page?: string;
  actions?: ReactNode;
};

export function TopBar({
  section = "Employee",
  page = "Dashboard",
  actions,
}: TopBarProps) {
  return (
    <div className="mb-5 flex items-center justify-between gap-4">
      <p className="text-[11px] font-medium uppercase tracking-[0.08em] text-muted-light">
        {section}{" "}
        <span className="text-muted-light/70">/</span> {page}
      </p>

      <div className="flex shrink-0 items-center gap-2">
        {actions}
        <button
          type="button"
          aria-label="Notifications"
          className="flex h-9 w-9 items-center justify-center rounded-[4px] border border-card-border bg-card text-[#333] transition-colors hover:bg-white"
        >
          <Bell className="h-[15px] w-[15px]" strokeWidth={1.75} />
        </button>

        <div
          aria-label={`${employeeDashboardProfile.fullName} profile`}
          className="flex h-9 w-9 items-center justify-center rounded-full bg-[#111] text-[11px] font-semibold text-white"
        >
          {employeeDashboardProfile.initials}
        </div>
      </div>
    </div>
  );
}
