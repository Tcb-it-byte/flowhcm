import { EmployeeLoginForm } from "@/components/auth/EmployeeLoginForm";

export default function EmployeeLoginPage() {
  return (
    <main className="flex min-h-full flex-1 flex-col lg:flex-row">
      <section className="flex w-full items-center bg-sidebar px-10 py-16 lg:w-[40%] lg:px-14 xl:px-16">
        <div className="max-w-[380px]">
          <p className="text-[13px] font-bold uppercase tracking-[0.08em] text-accent">
            The Crescent Builders
          </p>
          <p className="mt-2 text-[11px] font-medium uppercase tracking-[0.18em] text-white">
            Employee Workspace
          </p>
          <p className="mt-8 text-[13px] leading-relaxed text-white/70">
            Attendance, leave, payslips and documents in one place.
          </p>
        </div>
      </section>

      <section className="flex w-full flex-1 items-center justify-center bg-background px-6 py-16 lg:w-[60%]">
        <div className="w-full max-w-[420px] rounded-[4px] border border-card-border bg-card px-9 py-10 shadow-[0_1px_2px_rgba(0,0,0,0.04)]">
          <h1 className="text-[18px] font-bold uppercase tracking-[0.04em] text-[#1a1a1a]">
            Sign In
          </h1>
          <EmployeeLoginForm />
        </div>
      </section>
    </main>
  );
}
