import { Suspense } from "react";
import { MyAccountView } from "@/components/account/MyAccountView";
import { requireUser } from "@/lib/auth/session";

async function AccountContent() {
  const user = await requireUser();
  return <MyAccountView name={user.name ?? "Super Admin"} email={user.email} />;
}

export default function MyAccountPage() {
  return (
    <Suspense
      fallback={<div className="h-40 animate-pulse rounded-[4px] border border-card-border bg-card" />}
    >
      <AccountContent />
    </Suspense>
  );
}
