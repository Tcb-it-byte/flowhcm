import type { EmployeeStatus } from "@/data/employees";

export function EmployeeStatusBadge({ status }: { status: EmployeeStatus }) {
  const styles: Record<EmployeeStatus, string> = {
    Active: "bg-[#e8f5e9] text-[#2e7d32]",
    Inactive: "bg-[#ececec] text-[#616161]",
    "On Leave": "bg-[#f5f0d8] text-[#7a6b1a]",
  };

  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${styles[status]}`}
    >
      {status}
    </span>
  );
}
