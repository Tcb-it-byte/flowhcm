import { notFound } from "next/navigation";
import { EmployeeProfileView } from "@/components/employees/EmployeeProfileView";
import { employeeRecords, getEmployeeById } from "@/data/employees";

export function generateStaticParams() {
  return employeeRecords.map((employee) => ({ id: employee.id }));
}

export default async function EmployeeProfilePage({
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
