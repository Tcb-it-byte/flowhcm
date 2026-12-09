"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";

export default function SuperAdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    // Auth wiring comes later — navigate to dashboard for now
    router.push("/super-admin/dashboard");
  }

  return (
    <main className="flex flex-1 flex-col items-center justify-center bg-background px-6 py-16">
      <div className="w-full max-w-[380px] rounded-[4px] border border-card-border bg-card p-8 shadow-sm">
        <p className="text-[12px] font-bold uppercase tracking-[0.08em] text-accent">
          The Crescent Builders
        </p>
        <h1 className="mt-2 text-[22px] font-bold tracking-tight text-[#1a1a1a]">
          Super Admin Login
        </h1>
        <p className="mt-1.5 text-[13px] text-muted">
          Sign in to the organization control center.
        </p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <label className="block">
            <span className="mb-1.5 block text-[12px] font-medium text-muted">Email</span>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="h-10 w-full rounded-[4px] border border-card-border bg-white px-3 text-[13px] outline-none ring-accent focus:ring-2"
              placeholder="admin@company.com"
            />
          </label>

          <label className="block">
            <span className="mb-1.5 block text-[12px] font-medium text-muted">Password</span>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="h-10 w-full rounded-[4px] border border-card-border bg-white px-3 text-[13px] outline-none ring-accent focus:ring-2"
              placeholder="••••••••"
            />
          </label>

          <button
            type="submit"
            className="mt-2 flex h-10 w-full items-center justify-center rounded-[4px] bg-accent text-[13px] font-semibold text-white transition-colors hover:bg-accent-hover"
          >
            Sign In
          </button>
        </form>

        <Link
          href="/"
          className="mt-5 block text-center text-[12px] text-muted underline underline-offset-4 hover:text-[#1a1a1a]"
        >
          Back to role selection
        </Link>
      </div>
    </main>
  );
}
