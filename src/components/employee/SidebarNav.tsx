"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Clock3,
  ClipboardList,
  CalendarOff,
  Wallet,
  FileText,
  CircleUser,
  Megaphone,
  Bell,
  LifeBuoy,
  Shield,
  LogOut,
} from "lucide-react";

const navItems = [
  { href: "/employee/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/employee/attendance", label: "My Attendance & Time", icon: Clock3 },
  { href: "/employee/timesheets", label: "My Timesheets", icon: ClipboardList },
  { href: "/employee/leave", label: "My Leave", icon: CalendarOff },
  { href: "/employee/payroll", label: "My Payroll", icon: Wallet },
  { href: "/employee/documents", label: "My Documents", icon: FileText },
  { href: "/employee/profile", label: "My Profile", icon: CircleUser },
  { href: "/employee/announcements", label: "Announcements", icon: Megaphone },
  { href: "/employee/notifications", label: "Notifications", icon: Bell },
  { href: "/employee/support", label: "Help & Support", icon: LifeBuoy },
  { href: "/employee/account", label: "Account & Security", icon: Shield },
] as const;

export function SidebarNav() {
  const pathname = usePathname();

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <nav className="sidebar-scroll flex-1 space-y-0.5 overflow-y-auto px-2.5 pb-3 pt-2">
        {navItems.map((item) => {
          const active =
            pathname === item.href ||
            (item.href !== "/employee/dashboard" &&
              pathname.startsWith(`${item.href}/`));
          const Icon = item.icon;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-2.5 rounded-[4px] px-2.5 py-[9px] text-[12.5px] transition-colors ${
                active
                  ? "bg-accent font-semibold text-[#1a1a1a]"
                  : "font-medium text-white/88 hover:bg-white/5 hover:text-white"
              }`}
            >
              <Icon
                className={`h-[15px] w-[15px] shrink-0 ${
                  active ? "text-[#1a1a1a]" : "text-white/65"
                }`}
                strokeWidth={1.75}
              />
              <span className="leading-none">{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-white/10 px-2.5 py-3">
        <Link
          href="/login/employee"
          className="flex items-center gap-2.5 rounded-[4px] px-2.5 py-[9px] text-[12.5px] font-medium text-white/88 transition-colors hover:bg-white/5 hover:text-white"
        >
          <LogOut
            className="h-[15px] w-[15px] shrink-0 text-white/65"
            strokeWidth={1.75}
          />
          <span className="leading-none">Logout</span>
        </Link>
      </div>
    </div>
  );
}
