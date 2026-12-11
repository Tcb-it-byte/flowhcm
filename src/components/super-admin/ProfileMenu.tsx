"use client";

import Link from "next/link";
import { useState } from "react";
import { logoutAction } from "@/lib/auth/logout";

type ProfileMenuProps = {
  name: string;
  email: string;
  initials: string;
};

export function ProfileMenu({ name, email, initials }: ProfileMenuProps) {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative">
      <button
        type="button"
        aria-label="Super Admin profile"
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
        className="flex h-9 w-9 items-center justify-center rounded-full bg-[#111] text-[11px] font-semibold text-white"
      >
        {initials}
      </button>

      {open ? (
        <div className="absolute right-0 z-20 mt-2 w-56 rounded-[4px] border border-card-border bg-card p-2 shadow-sm">
          <div className="border-b border-card-border px-2.5 pb-2.5 pt-1.5">
            <p className="truncate text-[13px] font-semibold text-[#1a1a1a]">
              {name}
            </p>
            <p className="truncate text-[12px] text-muted">{email}</p>
          </div>
          <Link
            href="/super-admin/account"
            onClick={() => setOpen(false)}
            className="mt-1 block rounded-[4px] px-2.5 py-2 text-[12.5px] font-semibold text-[#1a1a1a] hover:bg-[#f5f5f0]"
          >
            My Account
          </Link>
          <form action={logoutAction}>
            <button
              type="submit"
              className="w-full rounded-[4px] px-2.5 py-2 text-left text-[12.5px] font-semibold text-[#1a1a1a] hover:bg-[#f5f5f0]"
            >
              Log out
            </button>
          </form>
        </div>
      ) : null}
    </div>
  );
}
