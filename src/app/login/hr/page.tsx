import Link from "next/link";

export default function HrLoginPage() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center bg-background px-6 py-16">
      <p className="text-[12px] font-bold uppercase tracking-[0.08em] text-accent">
        The Crescent Builders
      </p>
      <h1 className="mt-2 text-2xl font-semibold tracking-tight text-[#1a1a1a]">
        HR Login
      </h1>
      <p className="mt-2 max-w-sm text-center text-sm text-muted">
        Enter the HR Operations portal. Auth wiring comes next; for now open the
        designed screens directly.
      </p>
      <Link
        href="/hr/dashboard"
        className="mt-6 inline-flex h-10 items-center rounded-[4px] bg-accent px-4 text-[13px] font-semibold text-[#1a1a1a] transition-colors hover:bg-accent-hover"
      >
        Continue to HR portal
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
