"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Bell } from "lucide-react";
import { employeeDashboardProfile } from "@/data/employee-dashboard";
import {
  headerMenuNotifications,
  headerProfileLinks,
} from "@/data/employee-header-menus";

export function NotificationsMenuPanel() {
  return (
    <div className="w-[320px] overflow-hidden rounded-[4px] border border-card-border bg-card shadow-[0_8px_24px_rgba(0,0,0,0.08)]">
      <div className="flex items-center justify-between gap-3 border-b border-card-border px-4 py-3">
        <p className="text-[13px] font-semibold text-[#1a1a1a]">Notifications</p>
        <button
          type="button"
          className="text-[11.5px] font-semibold text-muted transition-colors hover:text-[#1a1a1a]"
        >
          Mark all read
        </button>
      </div>
      <ul>
        {headerMenuNotifications.map((item, index) => (
          <li
            key={item.id}
            className={`px-4 py-3 ${
              index < headerMenuNotifications.length - 1
                ? "border-b border-card-border"
                : ""
            }`}
          >
            <p className="text-[13px] font-semibold text-[#1a1a1a]">
              {item.title}
            </p>
            <p className="mt-1 text-[11.5px] text-muted">{item.time}</p>
          </li>
        ))}
      </ul>
      <div className="border-t border-card-border px-4 py-3">
        <Link
          href="/employee/notifications"
          className="text-[12px] font-semibold text-[#1a1a1a] underline-offset-2 hover:underline"
        >
          View all notifications
        </Link>
      </div>
    </div>
  );
}

export function ProfileMenuPanel() {
  const profile = employeeDashboardProfile;

  return (
    <div className="w-[260px] overflow-hidden rounded-[4px] border border-card-border bg-card shadow-[0_8px_24px_rgba(0,0,0,0.08)]">
      <div className="flex items-center gap-3 border-b border-card-border px-4 py-3.5">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#111] text-[12px] font-semibold text-accent">
          {profile.initials}
        </div>
        <div className="min-w-0">
          <p className="truncate text-[13px] font-semibold text-[#1a1a1a]">
            {profile.fullName}
          </p>
          <p className="mt-0.5 text-[11.5px] text-muted">{profile.employeeNo}</p>
        </div>
      </div>
      <ul>
        {headerProfileLinks.map((item) => (
          <li key={item.href} className="border-b border-card-border">
            <Link
              href={item.href}
              className="block px-4 py-3 text-[13px] font-medium text-[#1a1a1a] transition-colors hover:bg-[#fafaf7]"
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
      <div>
        <Link
          href="/login/employee"
          className="block px-4 py-3 text-[13px] font-bold text-[#1a1a1a] transition-colors hover:bg-[#fafaf7]"
        >
          Logout
        </Link>
      </div>
    </div>
  );
}

export function TopBarMenus() {
  const [open, setOpen] = useState<"notifications" | "profile" | null>(null);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function onPointerDown(event: MouseEvent) {
      if (!rootRef.current?.contains(event.target as Node)) {
        setOpen(null);
      }
    }

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(null);
    }

    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  return (
    <div ref={rootRef} className="flex shrink-0 items-center gap-2">
      <div className="relative">
        <button
          type="button"
          aria-label="Notifications"
          aria-expanded={open === "notifications"}
          onClick={() =>
            setOpen((current) =>
              current === "notifications" ? null : "notifications",
            )
          }
          className="flex h-9 w-9 items-center justify-center rounded-[4px] border border-card-border bg-card text-[#333] transition-colors hover:bg-white"
        >
          <Bell className="h-[15px] w-[15px]" strokeWidth={1.75} />
        </button>
        {open === "notifications" ? (
          <div className="absolute right-0 top-[calc(100%+8px)] z-40">
            <NotificationsMenuPanel />
          </div>
        ) : null}
      </div>

      <div className="relative">
        <button
          type="button"
          aria-label={`${employeeDashboardProfile.fullName} profile menu`}
          aria-expanded={open === "profile"}
          onClick={() =>
            setOpen((current) => (current === "profile" ? null : "profile"))
          }
          className="flex h-9 w-9 items-center justify-center rounded-full bg-[#111] text-[11px] font-semibold text-accent transition-opacity hover:opacity-90"
        >
          {employeeDashboardProfile.initials}
        </button>
        {open === "profile" ? (
          <div className="absolute right-0 top-[calc(100%+8px)] z-40">
            <ProfileMenuPanel />
          </div>
        ) : null}
      </div>
    </div>
  );
}
