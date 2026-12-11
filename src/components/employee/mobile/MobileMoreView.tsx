import Link from "next/link";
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
} from "lucide-react";
import { MobileChrome } from "@/components/employee/mobile/MobileChrome";
import { mobileMoreLinks } from "@/data/employee-mobile";

const icons = {
  dashboard: LayoutDashboard,
  attendance: Clock3,
  timesheets: ClipboardList,
  leave: CalendarOff,
  payroll: Wallet,
  documents: FileText,
  profile: CircleUser,
  announcements: Megaphone,
  notifications: Bell,
  support: LifeBuoy,
  account: Shield,
} as const;

export function MobileMoreView() {
  return (
    <MobileChrome active="more">
      <section className="overflow-hidden rounded-[4px] border border-card-border bg-card">
        <ul>
          {mobileMoreLinks.map((item, index) => {
            const Icon = icons[item.icon];
            return (
              <li
                key={item.href}
                className={
                  index < mobileMoreLinks.length - 1
                    ? "border-b border-card-border"
                    : ""
                }
              >
                <Link
                  href={item.href}
                  className="flex items-center gap-3 px-4 py-3.5 text-[13px] font-medium text-[#1a1a1a] transition-colors hover:bg-[#fafaf7]"
                >
                  <Icon
                    className="h-[16px] w-[16px] shrink-0 text-muted"
                    strokeWidth={1.75}
                  />
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </section>
    </MobileChrome>
  );
}
