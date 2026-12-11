"use client";

import Link from "next/link";
import { useState } from "react";
import { PageHeading } from "@/components/employee/PageHeading";
import { TopBar } from "@/components/employee/TopBar";
import {
  notificationPreferences,
  type PreferenceRow,
} from "@/data/employee-notifications";

function Toggle({
  checked,
  onChange,
  label,
}: {
  checked: boolean;
  onChange: () => void;
  label: string;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={onChange}
      className={`relative h-6 w-11 rounded-full transition-colors ${
        checked ? "bg-accent" : "bg-[#d5d5ce]"
      }`}
    >
      <span
        className={`absolute top-0.5 left-0.5 h-5 w-5 rounded-full bg-white transition-transform ${
          checked ? "translate-x-5" : "translate-x-0"
        }`}
      />
    </button>
  );
}

export function NotificationPreferencesView() {
  const [rows, setRows] = useState<PreferenceRow[]>(notificationPreferences);

  function updateRow(
    category: string,
    key: "inApp" | "email",
  ) {
    setRows((current) =>
      current.map((row) =>
        row.category === category ? { ...row, [key]: !row[key] } : row,
      ),
    );
  }

  return (
    <>
      <TopBar page="Notification Preferences" />
      <PageHeading
        title="Notification Preferences"
        actions={
          <Link
            href="/employee/notifications"
            className="inline-flex h-9 items-center justify-center rounded-[4px] border border-[#1a1a1a] bg-card px-3.5 text-[12.5px] font-semibold text-[#1a1a1a] transition-colors hover:bg-[#fafaf7]"
          >
            Back
          </Link>
        }
      />

      <section className="rounded-[4px] border border-card-border bg-card px-5 py-4">
        <h2 className="text-[13px] font-semibold text-[#1a1a1a]">
          Choose how you are notified
        </h2>

        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[480px] text-left">
            <thead>
              <tr className="border-b border-card-border text-[10.5px] font-semibold uppercase tracking-[0.06em] text-muted">
                <th className="py-3 pr-3 font-semibold">Category</th>
                <th className="py-3 pr-3 font-semibold">In-app</th>
                <th className="py-3 font-semibold">Email</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr
                  key={row.category}
                  className="border-b border-card-border last:border-b-0"
                >
                  <td className="py-3.5 pr-3 text-[13px] font-medium text-[#1a1a1a]">
                    {row.category}
                  </td>
                  <td className="py-3.5 pr-3">
                    <Toggle
                      checked={row.inApp}
                      label={`${row.category} in-app`}
                      onChange={() => updateRow(row.category, "inApp")}
                    />
                  </td>
                  <td className="py-3.5">
                    <Toggle
                      checked={row.email}
                      label={`${row.category} email`}
                      onChange={() => updateRow(row.category, "email")}
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <button
          type="button"
          className="mt-4 inline-flex h-9 items-center justify-center rounded-[4px] bg-accent px-3.5 text-[12.5px] font-semibold text-[#1a1a1a] transition-colors hover:bg-accent-hover"
        >
          Save preferences
        </button>
      </section>
    </>
  );
}
