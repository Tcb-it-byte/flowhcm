import { notFound } from "next/navigation";
import { PayrollApprovalView } from "@/components/payroll/PayrollApprovalView";
import { getPayrollRunBySlug } from "@/data/payroll";

export function generateStaticParams() {
  return [{ period: "december-2026" }];
}

export default async function PayrollApprovalPage({
  params,
}: {
  params: Promise<{ period: string }>;
}) {
  const { period } = await params;
  const run = getPayrollRunBySlug(period);

  if (!run || run.status !== "Pending") {
    notFound();
  }

  return <PayrollApprovalView />;
}