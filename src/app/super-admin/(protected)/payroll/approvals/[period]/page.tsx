import { Suspense } from "react";
import { notFound } from "next/navigation";
import { PayrollApprovalView } from "@/components/payroll/PayrollApprovalView";
import { getPayrollRunBySlug } from "@/data/payroll";

export function generateStaticParams() {
  return [{ period: "december-2026" }];
}

async function PayrollApprovalContent({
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

export default function PayrollApprovalPage({
  params,
}: {
  params: Promise<{ period: string }>;
}) {
  return (
    <Suspense fallback={null}>
      <PayrollApprovalContent params={params} />
    </Suspense>
  );
}