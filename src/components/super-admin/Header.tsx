import { Bell, Plus } from "lucide-react";

type HeaderProps = {
  title?: string;
  subtitle?: string;
};

export function Header({
  title = "Good Morning, Super Admin",
  subtitle = "Wednesday, December 9, 2026 • Organization Control Center",
}: HeaderProps) {
  return (
    <header className="mb-1 flex items-start justify-between gap-4 pb-4">
      <div>
        <h1 className="text-[24px] font-bold uppercase leading-tight tracking-[0.01em] text-[#1f1f1f]">
          {title}
        </h1>
        <p className="mt-1.5 text-[12.5px] text-muted">{subtitle}</p>
      </div>

      <div className="flex shrink-0 items-center gap-2 pt-0.5">
        <button
          type="button"
          aria-label="Notifications"
          className="flex h-9 w-9 items-center justify-center rounded-[4px] border border-card-border bg-card text-[#333] transition-colors hover:bg-white"
        >
          <Bell className="h-[15px] w-[15px]" strokeWidth={1.75} />
        </button>

        <button
          type="button"
          className="inline-flex h-9 items-center gap-1.5 rounded-[4px] bg-accent px-3 text-[12.5px] font-semibold text-white transition-colors hover:bg-accent-hover"
        >
          <Plus className="h-3.5 w-3.5" strokeWidth={2.5} />
          Quick Action
        </button>

        <div
          className="flex h-9 w-9 items-center justify-center rounded-full bg-[#111] text-[11px] font-semibold text-white"
          aria-label="Super Admin profile"
        >
          SA
        </div>
      </div>
    </header>
  );
}
