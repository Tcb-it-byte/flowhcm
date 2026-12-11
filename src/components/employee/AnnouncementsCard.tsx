import Link from "next/link";
import { employeeAnnouncements } from "@/data/employee-dashboard";

const tagStyles = {
  accent: "bg-[#f3ecd0] text-[#7a6b1a]",
  muted: "bg-[#ececec] text-[#616161]",
} as const;

export function AnnouncementsCard() {
  return (
    <section className="rounded-[4px] border border-card-border bg-card">
      <div className="flex items-center justify-between gap-3 border-b border-card-border px-5 py-4">
        <h2 className="text-[13px] font-semibold text-[#1a1a1a]">
          Announcements
        </h2>
        <Link
          href="/employee/announcements"
          className="text-[11.5px] font-semibold text-muted transition-colors hover:text-[#1a1a1a]"
        >
          View all
        </Link>
      </div>

      <ul className="px-5">
        {employeeAnnouncements.map((item, index) => (
          <li
            key={item.id}
            className={`flex items-center justify-between gap-3 py-3.5 ${
              index < employeeAnnouncements.length - 1
                ? "border-b border-card-border"
                : ""
            }`}
          >
            <span className="min-w-0 truncate text-[13px] font-medium text-[#1a1a1a]">
              {item.title}
            </span>
            <span
              className={`shrink-0 rounded-[3px] px-1.5 py-0.5 text-[10.5px] font-semibold leading-none ${tagStyles[item.tagTone]}`}
            >
              {item.tag}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
