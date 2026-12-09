import type { AttendanceStatus } from "@/data/attendance";

const styles: Record<AttendanceStatus, string> = {
  Present: "bg-[#e8f5e9] text-[#2e7d32]",
  Working: "bg-[#f3ecd0] text-[#7a6b1a]",
  Absent: "bg-[#ececec] text-[#616161]",
  Late: "bg-[#f3ecd0] text-[#7a6b1a]",
};

export function AttendanceStatusBadge({ status }: { status: AttendanceStatus }) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${styles[status]}`}
    >
      {status}
    </span>
  );
}
