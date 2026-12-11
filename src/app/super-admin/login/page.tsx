import { Suspense } from "react";
import { redirect } from "next/navigation";
import { SuperAdminLoginForm } from "@/components/auth/SuperAdminLoginForm";
import { getSession } from "@/lib/auth/session";

function LoginSkeleton() {
  return (
    <main className="flex min-h-full flex-1 flex-col lg:flex-row">
      <section className="hidden w-1/2 bg-sidebar lg:block" />
      <section className="flex w-full flex-1 items-center justify-center bg-background px-6 py-16 lg:w-1/2">
        <div className="h-80 w-full max-w-[420px] animate-pulse rounded-[4px] border border-card-border bg-card" />
      </section>
    </main>
  );
}

async function LoginScreen() {
  const session = await getSession();
  if (session) {
    redirect("/super-admin/dashboard");
  }

  return (
    <main className="flex min-h-full flex-1 flex-col lg:flex-row">
      <section className="flex w-full items-center bg-sidebar px-10 py-16 lg:w-1/2 lg:px-16 xl:px-20">
        <div className="max-w-[440px]">
          <p className="text-[13px] font-bold uppercase tracking-[0.08em] text-accent">
            The Crescent Builders
          </p>
          <p className="mt-2 text-[11px] font-medium uppercase tracking-[0.18em] text-white/75">
            Super Admin
          </p>
          <h1 className="mt-8 text-[34px] font-bold uppercase leading-[1.15] tracking-[0.02em] text-white sm:text-[40px]">
            Organization
            <br />
            Control Center
          </h1>
          <p className="mt-8 text-[12.5px] text-white/55">
            Human Resources • Workforce • Payroll • Administration
          </p>
        </div>
      </section>

      <section className="flex w-full items-center justify-center bg-background px-6 py-16 lg:w-1/2">
        <div className="w-full max-w-[420px] rounded-[4px] border border-card-border bg-card px-9 py-10">
          <h2 className="text-[18px] font-bold uppercase tracking-[0.04em] text-[#1a1a1a]">
            Sign In
          </h2>
          <SuperAdminLoginForm />
        </div>
      </section>
    </main>
  );
}

export default function SuperAdminLoginPage() {
  return (
    <Suspense fallback={<LoginSkeleton />}>
      <LoginScreen />
    </Suspense>
  );
}
