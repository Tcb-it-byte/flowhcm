import Link from "next/link";

const tabs = [
  { href: "/employee/attendance", label: "Today", match: "today" as const },
  {
    href: "/employee/attendance/history",
    label: "History",
    match: "history" as const,
  },
  {
    href: "/employee/attendance/idle",
    label: "Idle summary",
    match: "idle" as const,
  },
];

type AttendanceTabsProps = {
  active: "today" | "history" | "idle";
};

export function AttendanceTabs({ active }: AttendanceTabsProps) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      {tabs.map((tab) => {
        const isActive = tab.match === active;
        return (
          <Link
            key={tab.href}
            href={tab.href}
            className={`inline-flex h-9 items-center justify-center rounded-[4px] px-3.5 text-[12.5px] font-semibold transition-colors ${
              isActive
                ? "bg-accent text-[#1a1a1a]"
                : "border border-card-border bg-card text-[#1a1a1a] hover:bg-white"
            }`}
          >
            {tab.label}
          </Link>
        );
      })}
    </div>
  );
}
