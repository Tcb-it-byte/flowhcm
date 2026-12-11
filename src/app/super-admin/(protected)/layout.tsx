import { Suspense } from "react";
import { Sidebar } from "@/components/super-admin/Sidebar";
import { requireUser } from "@/lib/auth/session";

export default function SuperAdminProtectedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Suspense fallback={<ProtectedShellSkeleton />}>
      <ProtectedShell>{children}</ProtectedShell>
    </Suspense>
  );
}

async function ProtectedShell({ children }: { children: React.ReactNode }) {
  await requireUser();

  return (
    <div className="flex h-screen overflow-hidden bg-background">
      <Sidebar />
      <div className="min-w-0 flex-1 overflow-y-auto">
        <div className="w-full px-6 py-5 lg:px-7 xl:px-8">{children}</div>
      </div>
    </div>
  );
}

function ProtectedShellSkeleton() {
  return (
    <div className="flex h-screen overflow-hidden bg-background">
      <div className="h-full w-[236px] shrink-0 bg-sidebar" />
      <div className="min-w-0 flex-1 px-6 py-5 lg:px-7 xl:px-8">
        <div className="h-8 w-56 animate-pulse rounded-[4px] bg-[#e7e5dc]" />
        <div className="mt-4 h-48 animate-pulse rounded-[4px] border border-card-border bg-card" />
      </div>
    </div>
  );
}
