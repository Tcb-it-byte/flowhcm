import type { HrStatus } from "@/lib/hr-types";

export function StatusBadge({ status }: { status: HrStatus }) {
  const active = status === "Active";

  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
        active
          ? "bg-[#e8f5e9] text-[#2e7d32]"
          : "bg-[#ececec] text-[#616161]"
      }`}
    >
      {status}
    </span>
  );
}
