import Link from "next/link";
import { AttendanceTabs } from "@/components/employee/AttendanceTabs";
import { PageHeading } from "@/components/employee/PageHeading";
import { TopBar } from "@/components/employee/TopBar";
import { TimelineList } from "@/components/employee/attendance/TimelineList";
import { manualToday } from "@/data/employee-attendance";

function ActionButton({
  label,
  state,
}: {
  label: string;
  state: "primary" | "disabled" | "outline";
}) {
  if (state === "primary") {
    return (
      <button
        type="button"
        className="inline-flex h-10 flex-1 items-center justify-center rounded-[4px] bg-accent px-3 text-[12.5px] font-semibold text-[#1a1a1a] transition-colors hover:bg-accent-hover"
      >
        {label}
      </button>
    );
  }

  if (state === "outline") {
    return (
      <button
        type="button"
        className="inline-flex h-10 flex-1 items-center justify-center rounded-[4px] border border-[#1a1a1a] bg-card px-3 text-[12.5px] font-semibold text-[#1a1a1a] transition-colors hover:bg-[#fafaf7]"
      >
        {label}
      </button>
    );
  }

  return (
    <button
      type="button"
      disabled
      className="inline-flex h-10 flex-1 cursor-not-allowed items-center justify-center rounded-[4px] border border-card-border bg-[#f3f3ee] px-3 text-[12.5px] font-semibold text-muted-light"
    >
      {label}
    </button>
  );
}

export function ManualTodayView() {
  return (
    <>
      <TopBar page="Attendance & Time" />
      <PageHeading
        title="My Attendance & Time"
        actions={<AttendanceTabs active="today" />}
      />

      <div className="grid grid-cols-1 items-start gap-2.5 pb-2 lg:grid-cols-[minmax(0,1.55fr)_minmax(280px,1fr)]">
        <div className="flex flex-col gap-2.5">
          <section className="rounded-[4px] border border-card-border bg-card px-5 py-4">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <p className="text-[12.5px] font-medium text-muted">
                {manualToday.statusLabel}
              </p>
              <div className="text-right">
                <p className="text-[11.5px] font-medium text-muted">
                  Net working time
                </p>
                <p className="mt-1 text-[18px] font-bold leading-none tracking-tight text-[#1a1a1a]">
                  {manualToday.netWorking}
                </p>
              </div>
            </div>

            <h2 className="mt-3 text-[28px] font-bold leading-none tracking-tight text-[#1a1a1a]">
              {manualToday.status}
            </h2>

            <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
              <p className="text-[12.5px] text-muted">{manualToday.shiftLine}</p>
              <p className="text-[12.5px] text-muted">
                Breaks: {manualToday.breaks}
              </p>
            </div>

            <div className="mt-4 flex flex-col gap-2 border-t border-card-border pt-4 sm:flex-row">
              {manualToday.actions.map((action) => (
                <ActionButton
                  key={action.label}
                  label={action.label}
                  state={action.state}
                />
              ))}
            </div>
          </section>

          <section className="rounded-[4px] border border-card-border bg-card px-5 py-4">
            <h2 className="text-[13px] font-semibold text-[#1a1a1a]">
              Today&apos;s work timeline
            </h2>
            <div className="mt-1">
              <TimelineList events={manualToday.timeline} />
            </div>
          </section>
        </div>

        <div className="flex flex-col gap-2.5">
          <section className="rounded-[4px] border border-card-border bg-card px-5 py-4">
            <h2 className="text-[13px] font-semibold text-[#1a1a1a]">
              How this works
            </h2>
            <ul className="mt-3 space-y-2.5">
              {manualToday.howItWorks.map((item) => (
                <li
                  key={item.label}
                  className="flex items-center justify-between gap-3 text-[12.5px]"
                >
                  <span className="text-muted">{item.label}</span>
                  <span className="text-right font-semibold text-[#1a1a1a]">
                    {item.value}
                  </span>
                </li>
              ))}
            </ul>
          </section>

          <section className="rounded-[4px] border border-card-border bg-card px-5 py-4">
            <h2 className="text-[13px] font-semibold text-[#1a1a1a]">
              Quick links
            </h2>
            <div className="mt-3.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              <Link
                href="/employee/attendance/history"
                className="inline-flex h-10 items-center justify-center rounded-[4px] border border-[#1a1a1a] bg-card px-3 text-center text-[12.5px] font-semibold text-[#1a1a1a] transition-colors hover:bg-[#fafaf7]"
              >
                Attendance history
              </Link>
              <Link
                href="/employee/timesheets/correction"
                className="inline-flex h-10 items-center justify-center rounded-[4px] border border-[#1a1a1a] bg-card px-3 text-center text-[12.5px] font-semibold text-[#1a1a1a] transition-colors hover:bg-[#fafaf7]"
              >
                Request correction
              </Link>
            </div>
          </section>
        </div>
      </div>
    </>
  );
}
