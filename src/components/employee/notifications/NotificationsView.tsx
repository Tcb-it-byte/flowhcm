import Link from "next/link";
import { PageHeading } from "@/components/employee/PageHeading";
import { TopBar } from "@/components/employee/TopBar";
import {
  employeeNotifications,
  notificationFilters,
  notificationFooter,
} from "@/data/employee-notifications";

export function NotificationsView() {
  return (
    <>
      <TopBar page="Notifications" />
      <PageHeading
        title="Notifications"
        actions={
          <>
            <button
              type="button"
              className="inline-flex h-9 items-center justify-center rounded-[4px] border border-[#1a1a1a] bg-card px-3.5 text-[12.5px] font-semibold text-[#1a1a1a] transition-colors hover:bg-[#fafaf7]"
            >
              Mark all as read
            </button>
            <Link
              href="/employee/notifications/preferences"
              className="inline-flex h-9 items-center justify-center rounded-[4px] border border-[#1a1a1a] bg-card px-3.5 text-[12.5px] font-semibold text-[#1a1a1a] transition-colors hover:bg-[#fafaf7]"
            >
              Preferences
            </Link>
          </>
        }
      />

      <section className="rounded-[4px] border border-card-border bg-card px-5 py-4">
        <h2 className="mb-3 text-[13px] font-semibold text-[#1a1a1a]">
          Filter by category
        </h2>
        <div className="flex flex-wrap gap-2">
          {notificationFilters.map((filter) => {
            const active = filter === "All";
            return (
              <button
                key={filter}
                type="button"
                className={`inline-flex h-8 items-center rounded-full px-3 text-[12px] font-semibold transition-colors ${
                  active
                    ? "bg-[#e4ebe6] text-[#2f4f3f]"
                    : "bg-[#ececec] text-[#616161] hover:bg-[#e4e4e0]"
                }`}
              >
                {filter}
              </button>
            );
          })}
        </div>
      </section>

      <section className="mt-2.5 rounded-[4px] border border-card-border bg-card">
        <div className="border-b border-card-border px-5 py-4">
          <h2 className="text-[13px] font-semibold text-[#1a1a1a]">Recent</h2>
        </div>

        <ul className="px-5">
          {employeeNotifications.map((item, index) => (
            <li
              key={item.id}
              className={`flex flex-wrap items-center gap-3 py-3.5 ${
                index < employeeNotifications.length - 1
                  ? "border-b border-card-border"
                  : ""
              }`}
            >
              <span
                className={`h-2 w-2 shrink-0 rounded-full ${
                  item.unread ? "bg-accent" : "bg-[#d5d5ce]"
                }`}
                aria-hidden
              />
              <span className="inline-flex items-center rounded-full bg-[#ececec] px-2.5 py-0.5 text-[11px] font-semibold text-[#616161]">
                {item.category}
              </span>
              <p
                className={`min-w-0 flex-1 text-[13px] text-[#1a1a1a] ${
                  item.unread ? "font-semibold" : "font-medium"
                }`}
              >
                {item.message}
              </p>
              <span className="shrink-0 text-[12px] text-muted">{item.time}</span>
              <button
                type="button"
                className="inline-flex h-8 shrink-0 items-center justify-center rounded-[4px] border border-[#1a1a1a] bg-card px-3 text-[12px] font-semibold text-[#1a1a1a] transition-colors hover:bg-[#fafaf7]"
              >
                Open
              </button>
            </li>
          ))}
        </ul>
      </section>

      <p className="mt-3 pb-2 text-[11.5px] text-muted">{notificationFooter}</p>
    </>
  );
}
