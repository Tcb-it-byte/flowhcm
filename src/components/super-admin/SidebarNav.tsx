"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Users,
  UserRound,
  Network,
  Clock3,
  CalendarOff,
  Wallet,
  BarChart3,
  Bell,
  Megaphone,
  Settings,
  Shield,
  ScrollText,
  CircleUser,
} from "lucide-react";

const navItems = [
  { href: "/super-admin/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/super-admin/hr", label: "HR Management", icon: Users },
  { href: "/super-admin/employees", label: "Employee Management", icon: UserRound },
  { href: "/super-admin/organization", label: "Organization Structure", icon: Network },
  { href: "/super-admin/attendance", label: "Attendance Management", icon: Clock3 },
  { href: "/super-admin/leave", label: "Leave Management", icon: CalendarOff },
  { href: "/super-admin/payroll", label: "Payroll & Salary", icon: Wallet },
  { href: "/super-admin/reports", label: "Reports & Analytics", icon: BarChart3 },
  { href: "/super-admin/notifications", label: "Notifications", icon: Bell },
  { href: "/super-admin/announcements", label: "Announcements", icon: Megaphone },
  { href: "/super-admin/settings", label: "Company Settings", icon: Settings },
  { href: "/super-admin/roles", label: "Roles & Permissions", icon: Shield },
  { href: "/super-admin/audit-logs", label: "Audit Logs", icon: ScrollText },
  { href: "/super-admin/account", label: "My Account", icon: CircleUser },
] as const;

export function SidebarNav() {
  const pathname = usePathname();

  return (
    <nav className="sidebar-scroll flex-1 space-y-0.5 overflow-y-auto px-2.5 pb-4 pt-2">
      {navItems.map((item) => {
        const active =
          pathname === item.href ||
          (item.href !== "/super-admin/dashboard" && pathname.startsWith(`${item.href}/`)) ||
          (item.href === "/super-admin/hr" && pathname.startsWith("/super-admin/hr"));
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
              className={`h-[15px] w-[15px] shrink-0 ${active ? "text-[#1a1a1a]" : "text-white/65"}`}
              strokeWidth={1.75}
            />
            <span className="leading-none">{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
