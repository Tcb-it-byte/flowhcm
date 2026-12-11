"use client";

import { useState } from "react";
import { PageHeader } from "@/components/super-admin/PageHeader";
import {
  accountPreferenceDefaults,
  accountSessions,
} from "@/data/account";
import {
  logoutAction,
  logoutAllDevicesAction,
} from "@/lib/auth/logout";

const fieldClass =
  "h-10 w-full rounded-[4px] border border-card-border bg-white px-3 text-[13px] text-[#1a1a1a] outline-none focus:border-accent";

const labelClass =
  "mb-1.5 block text-[10.5px] font-semibold uppercase tracking-[0.08em] text-muted";

type MyAccountViewProps = {
  name: string;
  email: string;
};

export function MyAccountView({ name, email }: MyAccountViewProps) {
  const [notifications, setNotifications] = useState<string>(
    accountPreferenceDefaults.notifications,
  );
  const [dateTimeDisplay, setDateTimeDisplay] = useState<string>(
    accountPreferenceDefaults.dateTimeDisplay,
  );
  const [dashboard, setDashboard] = useState<string>(
    accountPreferenceDefaults.dashboard,
  );

  return (
    <>
      <PageHeader
        title="My Account"
        subtitle="Super Admin profile and security"
        actions={
          <>
            <form action={logoutAllDevicesAction}>
              <button
                type="submit"
                className="inline-flex h-9 items-center rounded-[4px] border border-card-border bg-card px-3.5 text-[12.5px] font-semibold text-[#1a1a1a] transition-colors hover:bg-white"
              >
                Log out of all devices
              </button>
            </form>
            <form action={logoutAction}>
              <button
                type="submit"
                className="inline-flex h-9 items-center rounded-[4px] border border-card-border bg-card px-3.5 text-[12.5px] font-semibold text-[#1a1a1a] transition-colors hover:bg-white"
              >
                Log out
              </button>
            </form>
          </>
        }
      />

      <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
        <section className="rounded-[4px] border border-card-border bg-card px-5 py-4">
          <h2 className="text-[12px] font-bold uppercase tracking-[0.06em] text-[#1a1a1a]">
            Profile
          </h2>
          <div className="mt-4 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
            <label className="block">
              <span className={labelClass}>Name</span>
              <input
                type="text"
                defaultValue={name}
                className={fieldClass}
                readOnly
              />
            </label>
            <label className="block">
              <span className={labelClass}>Email</span>
              <input
                type="email"
                defaultValue={email}
                className={fieldClass}
                readOnly
              />
            </label>
            <label className="block">
              <span className={labelClass}>Phone</span>
              <input type="text" className={fieldClass} />
            </label>
            <label className="block">
              <span className={labelClass}>Profile Photo</span>
              <span
                className={`${fieldClass} inline-flex cursor-pointer items-center text-muted`}
              >
                Upload
                <input type="file" accept="image/*" className="sr-only" />
              </span>
            </label>
          </div>
        </section>

        <section className="rounded-[4px] border border-card-border bg-card px-5 py-4">
          <h2 className="text-[12px] font-bold uppercase tracking-[0.06em] text-[#1a1a1a]">
            Security
          </h2>
          <div className="mt-4 flex flex-wrap gap-2">
            <button
              type="button"
              className="inline-flex h-9 items-center rounded-[4px] border border-card-border bg-card px-3.5 text-[12.5px] font-semibold text-[#1a1a1a] transition-colors hover:bg-white"
            >
              Change password
            </button>
            <button
              type="button"
              className="inline-flex h-9 items-center rounded-[4px] border border-card-border bg-card px-3.5 text-[12.5px] font-semibold text-[#1a1a1a] transition-colors hover:bg-white"
            >
              Enable MFA
            </button>
          </div>

          <div className="mt-4 overflow-x-auto">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="border-b border-card-border">
                  {["Device", "Last Active", "Action"].map((col) => (
                    <th
                      key={col}
                      className="py-2.5 pr-4 text-[10.5px] font-semibold uppercase tracking-[0.08em] text-muted last:pr-0"
                    >
                      {col}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {accountSessions.map((row) => (
                  <tr
                    key={row.device}
                    className="border-b border-card-border/80 last:border-b-0"
                  >
                    <td className="py-3 pr-4 text-[13px] font-semibold text-[#1a1a1a]">
                      {row.device}
                    </td>
                    <td className="py-3 pr-4 text-[13px] text-[#1a1a1a]">
                      {row.lastActive}
                    </td>
                    <td className="py-3">
                      {row.action ? (
                        <button
                          type="button"
                          className="text-[12.5px] font-semibold text-accent hover:text-accent-hover"
                        >
                          {row.action}
                        </button>
                      ) : (
                        <span className="text-[13px] text-[#1a1a1a]">—</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-[12px] text-muted-light">
            Last login and login history shown here.
          </p>
        </section>
      </div>

      <section className="mt-2.5 rounded-[4px] border border-card-border bg-card px-5 py-4 pb-5">
        <h2 className="text-[12px] font-bold uppercase tracking-[0.06em] text-[#1a1a1a]">
          Preferences
        </h2>
        <div className="mt-4 grid grid-cols-1 gap-3.5 md:grid-cols-3">
          <label className="block">
            <span className={labelClass}>Notifications</span>
            <select
              value={notifications}
              onChange={(e) => setNotifications(e.target.value)}
              className={fieldClass}
            >
              <option value="Email and in-app">Email and in-app</option>
            </select>
          </label>
          <label className="block">
            <span className={labelClass}>Date and Time Display</span>
            <select
              value={dateTimeDisplay}
              onChange={(e) => setDateTimeDisplay(e.target.value)}
              className={fieldClass}
            >
              <option value="MM/DD/YYYY">MM/DD/YYYY</option>
            </select>
          </label>
          <label className="block">
            <span className={labelClass}>Dashboard</span>
            <select
              value={dashboard}
              onChange={(e) => setDashboard(e.target.value)}
              className={fieldClass}
            >
              <option value="Default layout">Default layout</option>
            </select>
          </label>
        </div>
      </section>
    </>
  );
}
