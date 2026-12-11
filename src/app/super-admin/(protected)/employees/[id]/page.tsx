import { Suspense } from "react";
import { notFound } from "next/navigation";
import { EmployeeProfileView } from "@/components/employees/EmployeeProfileView";
import { employeeRecords, getEmployeeById } from "@/data/employees";

export function generateStaticParams() {
  return employeeRecords.map((employee) => ({ id: employee.id }));
}

async function EmployeeProfileContent({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const employee = getEmployeeById(id);

  if (!employee) {
    notFound();
  }

  return <EmployeeProfileView employee={employee} />;
}

export default function EmployeeProfilePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <Suspense fallback={null}>
      <EmployeeProfileContent params={params} />
    </Suspense>
  );
}
