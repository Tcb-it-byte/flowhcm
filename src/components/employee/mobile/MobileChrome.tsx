"use client";

import Link from "next/link";
import {
  LayoutDashboard,
  Clock3,
  CalendarOff,
  Wallet,
  CircleUser,
} from "lucide-react";
import { mobileTabs, type MobileTab } from "@/data/employee-mobile";

const tabIcons = {
  home: LayoutDashboard,
  attendance: Clock3,
  leave: CalendarOff,
  payslips: Wallet,
  more: CircleUser,
} as const;

type MobileChromeProps = {
  active: MobileTab;
  children: React.ReactNode;
};

export function MobileChrome({ active, children }: MobileChromeProps) {
  return (
    <div className="flex min-h-screen flex-col">
      <header className="flex h-12 shrink-0 items-center justify-between bg-sidebar px-4">
        <p className="text-[11px] font-bold uppercase tracking-[0.06em] text-accent">
          The Crescent Builders
        </p>
        <Link
          href="/employee/mobile/more"
          className="text-[12px] font-semibold text-white"
        >
          Menu
        </Link>
      </header>

      <main className="flex-1 overflow-y-auto px-4 py-4 pb-24">{children}</main>

      <nav className="fixed bottom-0 left-1/2 z-20 flex h-[64px] w-full max-w-[390px] -translate-x-1/2 items-stretch border-t border-white/10 bg-sidebar px-1">
        {mobileTabs.map((tab) => {
          const Icon = tabIcons[tab.id];
          const isActive = tab.id === active;
          return (
            <Link
              key={tab.id}
              href={tab.href}
              className={`flex flex-1 flex-col items-center justify-center gap-1 ${
                isActive ? "text-accent" : "text-white/75"
              }`}
            >
              <Icon className="h-[18px] w-[18px]" strokeWidth={1.75} />
              <span className="text-[10px] font-semibold leading-none">
                {tab.label}
              </span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
