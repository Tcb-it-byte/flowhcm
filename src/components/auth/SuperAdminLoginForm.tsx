"use client";

import { useActionState } from "react";
import { loginAction, type LoginState } from "@/lib/auth/login";

const initialState: LoginState = {};

export function SuperAdminLoginForm() {
  const [state, formAction, pending] = useActionState(loginAction, initialState);

  return (
    <>
      <form action={formAction} className="mt-6 space-y-4">
        <label className="block">
          <span className="mb-1.5 block text-[10.5px] font-semibold uppercase tracking-[0.08em] text-muted">
            Email
          </span>
          <input
            type="email"
            name="email"
            required
            autoComplete="email"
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
            name="password"
            required
            autoComplete="current-password"
            className="h-10 w-full rounded-[4px] border border-card-border bg-white px-3 text-[13px] text-[#1a1a1a] outline-none focus:border-accent"
          />
        </label>

        <label className="inline-flex cursor-pointer items-center gap-2 text-[13px] text-[#1a1a1a]">
          <input
            type="checkbox"
            name="keepSignedIn"
            className="h-4 w-4 accent-[var(--accent)]"
          />
          Keep me signed in
        </label>

        <button
          type="submit"
          disabled={pending}
          className="flex h-10 w-full items-center justify-center rounded-[4px] bg-accent text-[12.5px] font-bold uppercase tracking-[0.06em] text-[#1a1a1a] transition-colors hover:bg-accent-hover disabled:cursor-not-allowed disabled:opacity-60"
        >
          {pending ? "Signing In…" : "Sign In"}
        </button>
      </form>

      <button
        type="button"
        className="mt-4 text-[13px] font-semibold text-accent hover:text-accent-hover"
      >
        Forgot password?
      </button>

      {state.error ? (
        <div className="mt-4 rounded-[4px] border border-[#efcfc9] bg-[#f8e3e0] px-3.5 py-2.5 text-[12.5px] leading-snug text-[#b42318]">
          {state.error}
        </div>
      ) : null}

      <p className="mt-5 text-[12px] text-muted-light">
        Multi-factor code appears here when enabled.
      </p>
    </>
  );
}
