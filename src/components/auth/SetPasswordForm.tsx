"use client";

import { useActionState } from "react";
import { setPasswordAction, type SetPasswordState } from "@/app/invite/actions";

const initialState: SetPasswordState = { ok: false };

export function SetPasswordForm({ token }: { token: string }) {
  const [state, formAction, pending] = useActionState(setPasswordAction, initialState);

  if (state.ok && state.message) {
    return <p className="mt-4 text-[14px] leading-relaxed text-[#1a1a1a]">{state.message}</p>;
  }

  return (
    <form action={formAction} className="mt-6 space-y-4">
      <input type="hidden" name="token" value={token} />
      <label className="block">
        <span className="mb-1.5 block text-[10.5px] font-semibold uppercase tracking-[0.08em] text-muted">
          Password
        </span>
        <input
          type="password"
          name="password"
          required
          autoComplete="new-password"
          minLength={10}
          disabled={pending}
          className="h-10 w-full rounded-[4px] border border-card-border bg-white px-3 text-[13px] text-[#1a1a1a] outline-none focus:border-accent disabled:bg-[#f7f7f7]"
        />
        {state.fieldErrors?.password ? (
          <span className="mt-1 block text-[12px] text-[#b42318]">{state.fieldErrors.password}</span>
        ) : null}
      </label>
      <label className="block">
        <span className="mb-1.5 block text-[10.5px] font-semibold uppercase tracking-[0.08em] text-muted">
          Confirm password
        </span>
        <input
          type="password"
          name="confirm"
          required
          autoComplete="new-password"
          minLength={10}
          disabled={pending}
          className="h-10 w-full rounded-[4px] border border-card-border bg-white px-3 text-[13px] text-[#1a1a1a] outline-none focus:border-accent disabled:bg-[#f7f7f7]"
        />
        {state.fieldErrors?.confirm ? (
          <span className="mt-1 block text-[12px] text-[#b42318]">{state.fieldErrors.confirm}</span>
        ) : null}
      </label>
      <p className="text-[12px] text-muted">At least 10 characters, with a letter and a number.</p>
      {state.error ? (
        <div className="rounded-[4px] border border-[#efcfc9] bg-[#f8e3e0] px-3.5 py-2.5 text-[12.5px] text-[#b42318]">
          {state.error}
        </div>
      ) : null}
      <button
        type="submit"
        disabled={pending}
        className="flex h-10 w-full items-center justify-center rounded-[4px] bg-accent text-[12.5px] font-bold uppercase tracking-[0.06em] text-[#1a1a1a] transition-colors hover:bg-accent-hover disabled:cursor-not-allowed disabled:opacity-60"
      >
        {pending ? "Saving…" : "Set password"}
      </button>
    </form>
  );
}
