import { Suspense } from "react";
import { EmployeeDirectoryView } from "@/components/hr-portal/EmployeeDirectoryView";

export default function HrEmployeesPage() {
  return (
    <Suspense fallback={null}>
      <EmployeeDirectoryView />
    </Suspense>
  );
}
