"use client";

import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";

export default function SuperAdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [keepSignedIn, setKeepSignedIn] = useState(false);
  const [showError, setShowError] = useState(true);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setShowError(false);
    router.push("/super-admin/dashboard");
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

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <label className="block">
              <span className="mb-1.5 block text-[10.5px] font-semibold uppercase tracking-[0.08em] text-muted">
                Email
              </span>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@company.com"
                className="h-10 w-full rounded-[4px] border border-card-border bg-white px-3 text-[13px] text-[#1a1a1a] outline-none placeholder:text-muted-light focus:border-accent"
              />
            </label>

            <label className="block">
              <span className="mb-1.5 block text-[10.5px] font-semibold uppercase tracking-[0.08em] text-muted">
                Password
              </span>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="h-10 w-full rounded-[4px] border border-card-border bg-white px-3 text-[13px] text-[#1a1a1a] outline-none focus:border-accent"
              />
            </label>

            <label className="inline-flex cursor-pointer items-center gap-2 text-[13px] text-[#1a1a1a]">
              <input
                type="checkbox"
                checked={keepSignedIn}
                onChange={(e) => setKeepSignedIn(e.target.checked)}
                className="h-4 w-4 accent-[var(--accent)]"
              />
              Keep me signed in
            </label>

            <button
              type="submit"
              className="flex h-10 w-full items-center justify-center rounded-[4px] bg-accent text-[12.5px] font-bold uppercase tracking-[0.06em] text-[#1a1a1a] transition-colors hover:bg-accent-hover"
            >
              Sign In
            </button>
          </form>

          <button
            type="button"
            className="mt-4 text-[13px] font-semibold text-accent hover:text-accent-hover"
          >
            Forgot password?
          </button>

          {showError ? (
            <div className="mt-4 rounded-[4px] border border-[#efcfc9] bg-[#f8e3e0] px-3.5 py-2.5 text-[12.5px] leading-snug text-[#b42318]">
              Error state: email or password is incorrect.
            </div>
          ) : null}

          <p className="mt-5 text-[12px] text-muted-light">
            Multi-factor code appears here when enabled.
          </p>
        </div>
      </section>
    </main>
  );
}
