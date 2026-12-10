import type { PaymentStatus, PayrollRunStatus } from "@/data/payroll";

const styles: Record<PaymentStatus, string> = {
  Pending: "bg-[#f3ecd0] text-[#7a6b1a]",
  Processing: "bg-[#ececec] text-[#616161]",
  Paid: "bg-[#e8f5e9] text-[#2e7d32]",
  Failed: "bg-[#ececec] text-[#616161]",
  "Partially paid": "bg-[#f5e6d3] text-[#9a5b1a]",
};

export function PayrollStatusBadge({
  status,
}: {
  status: PaymentStatus | PayrollRunStatus;
}) {
  if (status === "Processing") {
    return (
      <span className="text-[12.5px] font-medium text-[#1a1a1a]">{status}</span>
    );
  }

  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${styles[status]}`}
    >
      {status}
    </span>
  );
}
