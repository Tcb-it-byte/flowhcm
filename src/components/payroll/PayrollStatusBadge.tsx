import type { PaymentStatus, PayrollRunStatus } from "@/data/payroll";

const styles: Record<PaymentStatus, string> = {
  Pending: "bg-[#f3ecd0] text-[#7a6b1a]",
  Processing: "bg-[#f8f4df] text-[#8a7a2a]",
  Paid: "bg-[#e8f5e9] text-[#2e7d32]",
  Failed: "bg-[#fdecea] text-[#c62828]",
  "Partially paid": "bg-[#f5e6d3] text-[#9a5b1a]",
};

export function PayrollStatusBadge({
  status,
}: {
  status: PaymentStatus | PayrollRunStatus;
}) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${styles[status]}`}
    >
      {status}
    </span>
  );
}
