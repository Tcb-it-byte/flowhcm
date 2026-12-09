import { Sidebar } from "@/components/super-admin/Sidebar";

export default function SuperAdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex h-screen overflow-hidden bg-background">
      <Sidebar />
      <div className="min-w-0 flex-1 overflow-y-auto">
        <div className="w-full px-6 py-5 lg:px-7 xl:px-8">{children}</div>
      </div>
    </div>
  );
}
