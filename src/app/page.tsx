import Link from "next/link";

const roles = [
  { href: "/login/super-admin", label: "Super Admin" },
  { href: "/login/hr", label: "HR" },
  { href: "/login/employee", label: "Employee" },
] as const;

export default function Home() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center bg-background px-6 py-16">
      <p className="text-[12px] font-bold uppercase tracking-[0.08em] text-accent">
        The Crescent Builders
      </p>
      <h1 className="mt-2 text-3xl font-semibold tracking-tight text-[#1a1a1a]">
        FlowHCM
      </h1>
      <p className="mt-2 text-sm text-muted">Choose a login</p>

      <nav className="mt-8 flex w-full max-w-sm flex-col gap-3">
        {roles.map((role) => (
          <Link
            key={role.href}
            href={role.href}
            className="rounded-[4px] border border-card-border bg-card px-4 py-3 text-center text-sm font-medium text-[#1a1a1a] transition-colors hover:border-accent hover:bg-white"
          >
            {role.label}
          </Link>
        ))}
      </nav>
    </main>
  );
}
