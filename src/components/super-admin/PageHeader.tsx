import { Bell } from "lucide-react";
import { ReactNode } from "react";

type PageHeaderProps = {
  title: string;
  subtitle?: ReactNode;
  actions?: ReactNode;
  showBell?: boolean;
};

export function PageHeader({
  title,
  subtitle,
  actions,
  showBell = true,
}: PageHeaderProps) {
  return (
    <header className="mb-1 flex items-start justify-between gap-4 pb-4">
      <div className="min-w-0">
        <h1 className="text-[24px] font-bold uppercase leading-tight tracking-[0.01em] text-[#1f1f1f]">
          {title}
        </h1>
        {subtitle ? (
          <div className="mt-1.5 text-[12.5px] text-muted">{subtitle}</div>
        ) : null}
      </div>

      <div className="flex shrink-0 items-center gap-2 pt-0.5">
        {showBell ? (
          <button
            type="button"
            aria-label="Notifications"
            className="flex h-9 w-9 items-center justify-center rounded-[4px] border border-card-border bg-card text-[#333] transition-colors hover:bg-white"
          >
            <Bell className="h-[15px] w-[15px]" strokeWidth={1.75} />
          </button>
        ) : null}
        {actions}
      </div>
    </header>
  );
}
