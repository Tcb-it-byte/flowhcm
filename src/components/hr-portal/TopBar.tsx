import { Bell, Search } from "lucide-react";
import { hrPortalProfile } from "@/data/hr-portal";

export function TopBar() {
  return (
    <div className="mb-5 flex items-center gap-4">
      <label className="relative min-w-0 flex-1">
        <span className="sr-only">Search</span>
        <Search
          className="pointer-events-none absolute left-3 top-1/2 h-[14px] w-[14px] -translate-y-1/2 text-muted-light"
          strokeWidth={1.75}
        />
        <input
          type="search"
          placeholder="Search employees, requests, records."
          className="h-9 w-full rounded-[4px] border border-card-border bg-card pl-9 pr-3 text-[12.5px] text-[#1a1a1a] outline-none placeholder:text-muted-light focus:border-accent"
        />
      </label>

      <div className="flex shrink-0 items-center gap-2.5">
        <div className="hidden text-right sm:block">
          <p className="text-[12.5px] font-semibold leading-tight text-[#1a1a1a]">
            {hrPortalProfile.fullName}
          </p>
          <p className="text-[11px] text-muted">{hrPortalProfile.role}</p>
        </div>

        <button
          type="button"
          aria-label="Notifications"
          className="flex h-9 w-9 items-center justify-center rounded-[4px] border border-card-border bg-card text-[#333] transition-colors hover:bg-white"
        >
          <Bell className="h-[15px] w-[15px]" strokeWidth={1.75} />
        </button>

        <div
          aria-hidden
          className="flex h-9 w-9 items-center justify-center rounded-full bg-sidebar text-[11px] font-bold text-white"
        >
          {hrPortalProfile.initials}
        </div>
      </div>
    </div>
  );
}
