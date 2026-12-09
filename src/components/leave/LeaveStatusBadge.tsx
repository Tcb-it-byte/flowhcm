import type { LeaveRequestStatus } from "@/data/leave";

export function LeaveStatusBadge({ status }: { status: LeaveRequestStatus }) {
  const styles: Record<LeaveRequestStatus, string> = {
    Pending: "bg-[#f3ecd0] text-[#7a6b1a]",
    Approved: "bg-[#e8f5e9] text-[#2e7d32]",
    Rejected: "bg-[#ececec] text-[#616161]",
  };

  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${styles[status]}`}
    >
      {status}
    </span>
  );
}
