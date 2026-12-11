import { Suspense } from "react";
import { EmployeeShell } from "@/components/employee/EmployeeShell";
import { Sidebar } from "@/components/employee/Sidebar";

function DesktopFallback({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-screen overflow-hidden bg-background">
      <Sidebar />
      <div className="min-w-0 flex-1 overflow-y-auto">
        <div className="w-full px-6 py-5 lg:px-7 xl:px-8">{children}</div>
      </div>
    </div>
  );
}

export default function EmployeeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Suspense fallback={<DesktopFallback>{children}</DesktopFallback>}>
      <EmployeeShell>{children}</EmployeeShell>
    </Suspense>
  );
}
