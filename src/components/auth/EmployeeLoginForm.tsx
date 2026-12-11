"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export function EmployeeLoginForm() {
  const router = useRouter();
  const [pending, setPending] = useState(false);

  return (
    <form
      className="mt-6 space-y-4"
      onSubmit={(e) => {
        e.preventDefault();
        setPending(true);
        router.push("/employee/dashboard");
      }}
    >
      <label className="block">
        <span className="mb-1.5 block text-[10.5px] font-semibold uppercase tracking-[0.08em] text-muted">
          Email
        </span>
        <input
          type="email"
          name="email"
          required
          autoComplete="email"
          placeholder="you@company.com"
          className="h-10 w-full rounded-[4px] border border-card-border bg-white px-3 text-[13px] text-[#1a1a1a] outline-none placeholder:text-muted-light focus:border-accent"
        />
      </label>

      <label className="block">
        <span className="mb-1.5 block text-[10.5px] font-semibold uppercase tracking-[0.08em] text-muted">
          Password
        </span>
        <input
          type="password"
          name="password"
          required
          autoComplete="current-password"
          defaultValue="password"
          className="h-10 w-full rounded-[4px] border border-card-border bg-white px-3 text-[13px] text-[#1a1a1a] outline-none focus:border-accent"
        />
      </label>

      <p className="text-[12px] text-muted">
        Forgot your password? Contact HR.
      </p>

      <button
        type="submit"
        disabled={pending}
        className="flex h-10 w-full items-center justify-center rounded-[4px] bg-accent text-[12.5px] font-bold text-[#1a1a1a] transition-colors hover:bg-accent-hover disabled:cursor-not-allowed disabled:opacity-60"
      >
        {pending ? "Signing in…" : "Sign in"}
      </button>
    </form>
  );
}
