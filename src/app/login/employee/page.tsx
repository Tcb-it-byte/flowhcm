import Link from "next/link";

export default function EmployeeLoginPage() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center bg-background px-6 py-16">
      <p className="text-[12px] font-bold uppercase tracking-[0.08em] text-accent">
        The Crescent Builders
      </p>
      <h1 className="mt-2 text-2xl font-semibold tracking-tight text-[#1a1a1a]">
        Employee Login
      </h1>
      <p className="mt-2 text-sm text-muted">
        Auth wiring comes next. Preview the Employee Portal UI below.
      </p>
      <Link
        href="/employee/dashboard"
        className="mt-8 inline-flex h-10 items-center justify-center rounded-[4px] bg-accent px-5 text-[13px] font-semibold text-[#1a1a1a] transition-colors hover:bg-accent-hover"
      >
        Open Employee Dashboard
      </Link>
      <Link
        href="/"
        className="mt-4 text-sm text-muted underline underline-offset-4 hover:text-[#1a1a1a]"
      >
        Back
      </Link>
    </main>
  );
}
