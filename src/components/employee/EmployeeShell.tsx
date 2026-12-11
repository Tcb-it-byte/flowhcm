"use client";

import { usePathname } from "next/navigation";
import { Sidebar } from "@/components/employee/Sidebar";

export function EmployeeShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isMobile = pathname.startsWith("/employee/mobile");

  if (isMobile) {
    return (
      <div className="min-h-screen bg-[#ebe9e0]">
        <div className="mx-auto flex min-h-screen w-full max-w-[390px] flex-col bg-background shadow-[0_0_0_1px_rgba(0,0,0,0.04)]">
          {children}
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-screen overflow-hidden bg-background">
      <Sidebar />
      <div className="min-w-0 flex-1 overflow-y-auto">
        <div className="w-full px-6 py-5 lg:px-7 xl:px-8">{children}</div>
      </div>
    </div>
  );
}
