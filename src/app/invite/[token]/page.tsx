import { Suspense } from "react";
import { SetPasswordForm } from "@/components/auth/SetPasswordForm";
import { authTokenStatus } from "@/lib/auth/account-access";

function InviteSkeleton() {
  return (
    <main className="flex min-h-full flex-1 items-center justify-center bg-background px-6 py-16">
      <div className="h-64 w-full max-w-[420px] animate-pulse rounded-[4px] border border-card-border bg-card" />
    </main>
  );
}

async function InviteContent({ params }: { params: Promise<{ token: string }> }) {
  const { token } = await params;
  const status = await authTokenStatus(token);

  return (
    <main className="flex min-h-full flex-1 items-center justify-center bg-background px-6 py-16">
      <div className="w-full max-w-[420px] rounded-[4px] border border-card-border bg-card px-9 py-10">
        <p className="text-[13px] font-bold uppercase tracking-[0.08em] text-accent">
          The Crescent Builders
        </p>
        <h1 className="mt-3 text-[22px] font-bold text-[#1a1a1a]">Set your password</h1>
        {status === "invalid" ? (
          <p className="mt-4 text-[13px] leading-relaxed text-[#444]">
            This link is invalid or has expired.
          </p>
        ) : (
          <SetPasswordForm token={token} />
        )}
      </div>
    </main>
  );
}

export default function InvitePage({
  params,
}: {
  params: Promise<{ token: string }>;
}) {
  return (
    <Suspense fallback={<InviteSkeleton />}>
      <InviteContent params={params} />
    </Suspense>
  );
}
