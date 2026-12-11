import type { HrDirectoryStatus, HrOrgStatus } from "@/data/hr-portal";

const styles: Record<HrDirectoryStatus | HrOrgStatus, string> = {
  Active: "bg-[#e8f5e9] text-[#2e7d32]",
  Probation: "bg-[#fff4d6] text-[#8a6a00]",
  Inactive: "bg-[#ececec] text-[#616161]",
  "On Leave": "bg-[#eef3ff] text-[#3b5bdb]",
};

export function StatusBadge({
  status,
}: {
  status: HrDirectoryStatus | HrOrgStatus;
}) {
  return (
    <span
      className={`inline-flex items-center rounded-[3px] px-1.5 py-0.5 text-[10.5px] font-semibold leading-none ${styles[status]}`}
    >
      {status}
    </span>
  );
}
