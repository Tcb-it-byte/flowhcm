import { MobileChrome } from "@/components/employee/mobile/MobileChrome";
import { mobileAttendance } from "@/data/employee-mobile";

export function MobileAttendanceView() {
  return (
    <MobileChrome active="attendance">
      <section className="rounded-[4px] border border-card-border bg-card px-4 py-4">
        <p className="text-[24px] font-bold leading-none text-[#1a1a1a]">
          {mobileAttendance.status}
        </p>
        <p className="mt-2 text-[12.5px] text-muted">{mobileAttendance.detail}</p>
        <button
          type="button"
          className="mt-4 flex h-11 w-full items-center justify-center rounded-[4px] bg-accent text-[13px] font-semibold text-[#1a1a1a]"
        >
          Start Break
        </button>
        <button
          type="button"
          className="mt-2.5 flex h-11 w-full items-center justify-center rounded-[4px] border border-[#1a1a1a] bg-card text-[13px] font-semibold text-[#1a1a1a]"
        >
          End My Day
        </button>
      </section>

      <section className="mt-2.5 rounded-[4px] border border-card-border bg-card px-4 py-4">
        <p className="text-[13px] font-semibold text-[#1a1a1a]">Timeline</p>
        <ul className="mt-3">
          {mobileAttendance.timeline.map((row, index) => (
            <li
              key={`${row.time}-${row.label}`}
              className={`flex items-center justify-between gap-3 py-3 text-[13px] ${
                index < mobileAttendance.timeline.length - 1
                  ? "border-b border-card-border"
                  : ""
              }`}
            >
              <span className="tabular-nums font-medium text-[#1a1a1a]">
                {row.time}
              </span>
              <span className="text-right text-[#1a1a1a]">{row.label}</span>
            </li>
          ))}
        </ul>
      </section>
    </MobileChrome>
  );
}
