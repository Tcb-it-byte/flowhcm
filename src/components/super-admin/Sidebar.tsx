import { Suspense } from "react";
import { SidebarNav } from "@/components/super-admin/SidebarNav";

export function Sidebar() {
  return (
    <aside className="flex h-full w-[236px] shrink-0 flex-col bg-sidebar text-white">
      <div className="px-4 pb-3 pt-5">
        <p className="text-[12px] font-bold uppercase leading-[1.25] tracking-[0.06em] text-accent">
          The Crescent Builders
        </p>
        <p className="mt-1 text-[10px] font-medium uppercase tracking-[0.14em] text-white/65">
          Super Admin
        </p>
      </div>

      <Suspense fallback={null}>
        <SidebarNav />
      </Suspense>
    </aside>
  );
}
