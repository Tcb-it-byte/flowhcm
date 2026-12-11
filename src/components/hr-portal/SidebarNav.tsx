"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Users,
  UserPlus,
  Clock3,
  ClipboardList,
  CalendarOff,
  Wallet,
  FileText,
  Inbox,
  Megaphone,
  BarChart3,
  UserMinus,
  Bell,
  Settings,
  LogOut,
} from "lucide-react";

type SubItem = {
  href: string;
  label: string;
  match: "exact" | "prefix" | "directory";
};

const employeeSubItems: SubItem[] = [
  { href: "/hr/employees", label: "Directory", match: "directory" },
  { href: "/hr/employees/departments", label: "Departments", match: "exact" },
  { href: "/hr/employees/designations", label: "Designations", match: "exact" },
];

const recruitmentSubItems: SubItem[] = [
  { href: "/hr/recruitment", label: "Dashboard", match: "exact" },
  { href: "/hr/recruitment/jobs", label: "Jobs", match: "prefix" },
  { href: "/hr/recruitment/candidates", label: "Candidates", match: "prefix" },
  { href: "/hr/recruitment/joining", label: "Joining", match: "prefix" },
];

const attendanceSubItems: SubItem[] = [
  { href: "/hr/attendance", label: "Overview", match: "exact" },
  { href: "/hr/attendance/daily", label: "Daily attendance", match: "prefix" },
  { href: "/hr/attendance/issues", label: "Issues", match: "prefix" },
  { href: "/hr/attendance/ghl", label: "GHL integration", match: "prefix" },
  { href: "/hr/attendance/fallback", label: "Fallback", match: "prefix" },
  { href: "/hr/attendance/corrections", label: "Corrections", match: "prefix" },
  { href: "/hr/attendance/exceptions", label: "Exceptions", match: "prefix" },
];

const timesheetSubItems: SubItem[] = [
  { href: "/hr/timesheets", label: "Overview", match: "exact" },
  {
    href: "/hr/timesheets/working-hours",
    label: "Working hours",
    match: "prefix",
  },
  {
    href: "/hr/timesheets/corrections",
    label: "Corrections",
    match: "prefix",
  },
];

const navItems = [
  { href: "/hr/dashboard", label: "Dashboard", icon: LayoutDashboard },
  {
    href: "/hr/employees",
    label: "Employee Management",
    icon: Users,
    children: employeeSubItems,
  },
  {
    href: "/hr/recruitment",
    label: "Recruitment & Onboarding",
    icon: UserPlus,
    children: recruitmentSubItems,
  },
  {
    href: "/hr/attendance",
    label: "Attendance & Time",
    icon: Clock3,
    children: attendanceSubItems,
  },
  {
    href: "/hr/timesheets",
    label: "Timesheets",
    icon: ClipboardList,
    children: timesheetSubItems,
  },
  { href: "/hr/leave", label: "Leave Management", icon: CalendarOff },
  { href: "/hr/payroll", label: "Payroll Management", icon: Wallet },
  { href: "/hr/documents", label: "Documents & HR Letters", icon: FileText },
  { href: "/hr/requests", label: "Employee Requests", icon: Inbox },
  { href: "/hr/announcements", label: "Announcements", icon: Megaphone },
  { href: "/hr/reports", label: "Reports & Analytics", icon: BarChart3 },
  { href: "/hr/separation", label: "Separation & Offboarding", icon: UserMinus },
  { href: "/hr/notifications", label: "Notifications", icon: Bell },
  { href: "/hr/settings", label: "HR Settings", icon: Settings },
] as const;

function isActivePath(pathname: string, href: string) {
  if (href === "/hr/dashboard") return pathname === href;
  if (href === "/hr/employees") {
    return pathname === "/hr/employees" || pathname.startsWith("/hr/employees/");
  }
  if (href === "/hr/recruitment") {
    return (
      pathname === "/hr/recruitment" || pathname.startsWith("/hr/recruitment/")
    );
  }
  if (href === "/hr/attendance") {
    return (
      pathname === "/hr/attendance" || pathname.startsWith("/hr/attendance/")
    );
  }
  if (href === "/hr/timesheets") {
    return (
      pathname === "/hr/timesheets" || pathname.startsWith("/hr/timesheets/")
    );
  }
  return pathname === href || pathname.startsWith(`${href}/`);
}

function isChildActive(pathname: string, child: SubItem) {
  if (child.match === "exact") return pathname === child.href;
  if (child.match === "prefix") {
    return pathname === child.href || pathname.startsWith(`${child.href}/`);
  }
  return (
    pathname === "/hr/employees" ||
    pathname.startsWith("/hr/employees/add") ||
    pathname.startsWith("/hr/employees/dialogs") ||
    /^\/hr\/employees\/EMP-/.test(pathname)
  );
}

export function SidebarNav() {
  const pathname = usePathname();

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <nav className="sidebar-scroll flex-1 space-y-0.5 overflow-y-auto px-2.5 pb-3 pt-2">
        {navItems.map((item) => {
          const active = isActivePath(pathname, item.href);
          const Icon = item.icon;
          const hasChildren = "children" in item && item.children;

          return (
            <div key={item.href}>
              <Link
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

              {hasChildren && active ? (
                <div className="mb-1 ml-[26px] mt-0.5 space-y-0.5 border-l border-white/15 pl-2.5">
                  {item.children.map((child) => {
                    const childActive = isChildActive(pathname, child);

                    return (
                      <Link
                        key={child.href}
                        href={child.href}
                        className={`block rounded-[4px] px-2 py-1.5 text-[12px] transition-colors ${
                          childActive
                            ? "font-semibold text-accent"
                            : "font-medium text-white/70 hover:text-white"
                        }`}
                      >
                        {child.label}
                      </Link>
                    );
                  })}
                </div>
              ) : null}
            </div>
          );
        })}
      </nav>

      <div className="border-t border-white/10 px-2.5 py-3">
        <Link
          href="/login/hr"
          className="flex items-center gap-2.5 rounded-[4px] px-2.5 py-[9px] text-[12.5px] font-medium text-white/88 transition-colors hover:bg-white/5 hover:text-white"
        >
          <LogOut
            className="h-[15px] w-[15px] shrink-0 text-white/65"
            strokeWidth={1.75}
          />
          <span className="leading-none">HR account & Logout</span>
        </Link>
      </div>
    </div>
  );
}
