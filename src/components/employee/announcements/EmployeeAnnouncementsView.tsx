import { PageHeading } from "@/components/employee/PageHeading";
import { TopBar } from "@/components/employee/TopBar";
import {
  announcementPriorityStyles,
  announcementReadStyles,
  announcementsFooter,
  employeeAnnouncementFilters,
  employeeAnnouncementRows,
} from "@/data/employee-announcements";

const fieldClass =
  "h-10 w-full rounded-[4px] border border-card-border bg-white px-3 text-[13px] text-[#1a1a1a] outline-none focus:border-accent";

const labelClass =
  "mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.07em] text-muted";

export function EmployeeAnnouncementsView() {
  return (
    <>
      <TopBar page="Announcements" />
      <PageHeading
        title="Announcements"
        actions={
          <button
            type="button"
            className="inline-flex h-9 items-center justify-center rounded-[4px] border border-[#1a1a1a] bg-card px-3.5 text-[12.5px] font-semibold text-[#1a1a1a] transition-colors hover:bg-[#fafaf7]"
          >
            Show archived
          </button>
        }
      />

      <section className="rounded-[4px] border border-card-border bg-card px-5 py-4">
        <h2 className="text-[13px] font-semibold text-[#1a1a1a]">Filters</h2>
        <div className="mt-3.5 grid grid-cols-1 gap-3 sm:grid-cols-3">
          <label className="block">
            <span className={labelClass}>Category</span>
            <select
              className={fieldClass}
              defaultValue={employeeAnnouncementFilters.category}
            >
              <option>All</option>
              <option>Safety</option>
              <option>Payroll</option>
              <option>General</option>
              <option>Policy</option>
            </select>
          </label>
          <label className="block">
            <span className={labelClass}>Priority</span>
            <select
              className={fieldClass}
              defaultValue={employeeAnnouncementFilters.priority}
            >
              <option>All</option>
              <option>High</option>
              <option>Normal</option>
            </select>
          </label>
          <label className="block">
            <span className={labelClass}>Status</span>
            <select
              className={fieldClass}
              defaultValue={employeeAnnouncementFilters.status}
            >
              <option>All</option>
              <option>Unread</option>
              <option>Read</option>
            </select>
          </label>
        </div>
      </section>

      <section className="mt-2.5 rounded-[4px] border border-card-border bg-card">
        <div className="border-b border-card-border px-5 py-4">
          <h2 className="text-[13px] font-semibold text-[#1a1a1a]">
            Latest notices
          </h2>
        </div>

        <ul className="px-5">
          {employeeAnnouncementRows.map((row, index) => (
            <li
              key={row.id}
              className={`flex flex-col gap-3 py-4 lg:flex-row lg:items-center lg:justify-between ${
                index < employeeAnnouncementRows.length - 1
                  ? "border-b border-card-border"
                  : ""
              }`}
            >
              <div className="min-w-0 flex-1">
                <p className="text-[13px] font-semibold text-[#1a1a1a]">
                  {row.title}
                </p>
                <p className="mt-1 text-[12.5px] text-muted">{row.description}</p>
              </div>

              <div className="flex flex-wrap items-center gap-2 lg:justify-end">
                <span className="inline-flex items-center rounded-full bg-[#ececec] px-2.5 py-0.5 text-[11px] font-semibold text-[#616161]">
                  {row.category}
                </span>
                <span
                  className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${announcementPriorityStyles[row.priority]}`}
                >
                  {row.priority}
                </span>
                <span className="text-[12px] text-muted">{row.dates}</span>
                <span
                  className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${announcementReadStyles[row.status]}`}
                >
                  {row.status}
                </span>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <p className="mt-3 pb-2 text-[11.5px] text-muted">{announcementsFooter}</p>
    </>
  );
}
