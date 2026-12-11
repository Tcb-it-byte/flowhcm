import { ReactNode } from "react";
import { TopBarMenus } from "@/components/employee/TopBarMenus";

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
        <TopBarMenus />
      </div>
    </div>
  );
}
