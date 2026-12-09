"use client";

import { useState, type ReactNode } from "react";
import { PageHeader } from "@/components/super-admin/PageHeader";
import {
  regionalSettingsDefaults,
  settingsSections,
  type SettingsSection,
} from "@/data/settings";

const fieldClass =
  "h-10 w-full rounded-[4px] border border-card-border bg-white px-3 text-[13px] text-[#1a1a1a] outline-none placeholder:text-muted-light focus:border-accent";

const labelClass =
  "mb-1.5 block text-[10.5px] font-semibold uppercase tracking-[0.08em] text-muted";

const sectionTitleClass =
  "text-[12px] font-bold uppercase tracking-[0.06em] text-[#1a1a1a]";

const thClass =
  "py-2.5 pr-4 text-[10.5px] font-semibold uppercase tracking-[0.08em] text-muted last:pr-0";

const tdClass = "py-3.5 pr-4 text-[13px] text-[#1a1a1a] last:pr-0";

const addButtonClass =
  "inline-flex h-9 items-center rounded-[4px] border border-card-border bg-card px-3 text-[12.5px] font-semibold text-[#1a1a1a] transition-colors hover:bg-white";

const notificationCategories = [
  "Payroll",
  "Security",
  "Leave",
  "Attendance",
] as const;

type NotificationCategory = (typeof notificationCategories)[number];

const documentTypes = [
  { type: "ID copy", required: "Yes", template: "[template]" },
  { type: "Contract", required: "Yes", template: "[template]" },
  { type: "Certificate", required: "No", template: "[template]" },
] as const;

function PreservedRecordsNote() {
  return (
    <p className="mt-3 text-[12px] text-muted-light">
      Historical records are preserved when settings change.
    </p>
  );
}

function SectionCard({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="rounded-[4px] border border-card-border bg-card px-5 py-4">
      <h2 className={sectionTitleClass}>{title}</h2>
      {children}
    </section>
  );
}

function CompanyProfilePanel() {
  const [country, setCountry] = useState<string>(
    regionalSettingsDefaults.country,
  );
  const [timezone, setTimezone] = useState<string>(
    regionalSettingsDefaults.timezone,
  );

  return (
    <SectionCard title="Company Profile">
      <div className="mt-4 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
        <label className="block">
          <span className={labelClass}>Legal Company Name</span>
          <input type="text" className={fieldClass} />
        </label>
        <label className="block">
          <span className={labelClass}>Display Name</span>
          <input type="text" className={fieldClass} />
        </label>
        <label className="block">
          <span className={labelClass}>Website</span>
          <input type="text" className={fieldClass} />
        </label>
        <label className="block">
          <span className={labelClass}>Official Email</span>
          <input type="text" className={fieldClass} />
        </label>
        <label className="block">
          <span className={labelClass}>Phone Number</span>
          <input type="text" className={fieldClass} />
        </label>
        <label className="block">
          <span className={labelClass}>Country</span>
          <select
            value={country}
            onChange={(e) => setCountry(e.target.value)}
            className={fieldClass}
          >
            <option value="United States">United States</option>
          </select>
        </label>
        <label className="block">
          <span className={labelClass}>Timezone</span>
          <select
            value={timezone}
            onChange={(e) => setTimezone(e.target.value)}
            className={fieldClass}
          >
            <option value="America/Chicago">America/Chicago</option>
          </select>
        </label>
        <label className="block sm:col-span-2">
          <span className={labelClass}>Address</span>
          <input type="text" className={fieldClass} />
        </label>
        <label className="block sm:col-span-2">
          <span className={labelClass}>Company Logo</span>
          <input
            type="text"
            readOnly
            placeholder="Upload"
            className={fieldClass}
          />
        </label>
      </div>
      <PreservedRecordsNote />
    </SectionCard>
  );
}

function RegionalSettingsPanel() {
  const [country, setCountry] = useState<string>(
    regionalSettingsDefaults.country,
  );
  const [timezone, setTimezone] = useState<string>(
    regionalSettingsDefaults.timezone,
  );
  const [dateFormat, setDateFormat] = useState<string>(
    regionalSettingsDefaults.dateFormat,
  );
  const [currency, setCurrency] = useState<string>(
    regionalSettingsDefaults.currency,
  );

  return (
    <>
      <section className="rounded-[4px] border border-card-border bg-card px-5 py-4">
        <h2 className={sectionTitleClass}>Regional Settings</h2>
        <div className="mt-4 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
          <label className="block">
            <span className={labelClass}>Country</span>
            <select
              value={country}
              onChange={(e) => setCountry(e.target.value)}
              className={fieldClass}
            >
              <option value="United States">United States</option>
            </select>
          </label>

          <label className="block">
            <span className={labelClass}>Timezone</span>
            <select
              value={timezone}
              onChange={(e) => setTimezone(e.target.value)}
              className={fieldClass}
            >
              <option value="America/Chicago">America/Chicago</option>
            </select>
          </label>

          <label className="block">
            <span className={labelClass}>Date Format</span>
            <select
              value={dateFormat}
              onChange={(e) => setDateFormat(e.target.value)}
              className={fieldClass}
            >
              <option value="MM/DD/YYYY">MM/DD/YYYY</option>
            </select>
          </label>

          <label className="block">
            <span className={labelClass}>Currency</span>
            <select
              value={currency}
              onChange={(e) => setCurrency(e.target.value)}
              className={fieldClass}
            >
              <option value="USD">USD</option>
            </select>
          </label>
        </div>
      </section>

      <section className="mt-2.5 rounded-[4px] border border-card-border bg-card px-5 py-4">
        <h2 className={sectionTitleClass}>Confirm High-Impact Change</h2>
        <p className="mt-3 text-[13px] leading-relaxed text-[#4a4a4a]">
          Changing the timezone affects how new attendance is displayed. Past
          records are not recalculated.
        </p>
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <button
            type="button"
            className="inline-flex h-9 items-center rounded-[4px] border border-card-border bg-card px-3.5 text-[12.5px] font-semibold text-[#1a1a1a] transition-colors hover:bg-white"
          >
            Cancel
          </button>
          <button
            type="button"
            className="inline-flex h-9 items-center rounded-[4px] bg-accent px-3.5 text-[12.5px] font-bold text-[#1a1a1a] transition-colors hover:bg-accent-hover"
          >
            Confirm Change
          </button>
        </div>
      </section>
    </>
  );
}

function WorkSchedulesPanel() {
  const [workingDays, setWorkingDays] = useState("Mon–Fri");
  const [shiftHours, setShiftHours] = useState("09:00 – 17:00");

  return (
    <SectionCard title="Work Schedules">
      <div className="mt-4 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
        <label className="block">
          <span className={labelClass}>Working Days</span>
          <select
            value={workingDays}
            onChange={(e) => setWorkingDays(e.target.value)}
            className={fieldClass}
          >
            <option value="Mon–Fri">Mon–Fri</option>
          </select>
        </label>
        <label className="block">
          <span className={labelClass}>Shift Hours</span>
          <input
            type="text"
            value={shiftHours}
            onChange={(e) => setShiftHours(e.target.value)}
            className={fieldClass}
          />
        </label>
      </div>

      <div className="mt-4 overflow-x-auto">
        <table className="w-full min-w-[480px] border-collapse text-left">
          <thead>
            <tr className="border-b border-card-border">
              {["Schedule", "Applies to", "Hours"].map((col) => (
                <th key={col} className={thClass}>
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-card-border/80">
              <td className={tdClass}>Standard</td>
              <td className={tdClass}>All employees</td>
              <td className="py-3.5 text-[13px] text-[#1a1a1a]">
                09:00 – 17:00
              </td>
            </tr>
            <tr>
              <td className={tdClass}>[custom]</td>
              <td className={tdClass}>[employees]</td>
              <td className="py-3.5 text-[13px] text-[#1a1a1a]">[hrs]</td>
            </tr>
          </tbody>
        </table>
      </div>

      <button type="button" className={`${addButtonClass} mt-3`}>
        + Add schedule
      </button>
      <PreservedRecordsNote />
    </SectionCard>
  );
}

function AttendanceRulesPanel() {
  const [gpsRequired, setGpsRequired] = useState(true);

  return (
    <SectionCard title="Attendance Rules">
      <div className="mt-4 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
        <label className="block">
          <span className={labelClass}>Grace Period (min)</span>
          <input type="text" placeholder="[min]" className={fieldClass} />
        </label>
        <label className="block">
          <span className={labelClass}>Break Rules</span>
          <input type="text" placeholder="[rules]" className={fieldClass} />
        </label>
      </div>
      <label className="mt-3.5 inline-flex cursor-pointer items-center gap-2 text-[13px] text-[#1a1a1a]">
        <input
          type="checkbox"
          checked={gpsRequired}
          onChange={(e) => setGpsRequired(e.target.checked)}
          className="h-4 w-4 accent-[var(--accent)]"
        />
        GPS required
      </label>
      <PreservedRecordsNote />
    </SectionCard>
  );
}

function LeavePoliciesPanel() {
  return (
    <SectionCard title="Leave Policies">
      <PreservedRecordsNote />
    </SectionCard>
  );
}

function PayrollSettingsPanel() {
  const [period, setPeriod] = useState("Monthly");
  const [currency, setCurrency] = useState<string>(
    regionalSettingsDefaults.currency,
  );

  return (
    <SectionCard title="Payroll Settings">
      <div className="mt-4 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
        <label className="block">
          <span className={labelClass}>Payroll Period</span>
          <select
            value={period}
            onChange={(e) => setPeriod(e.target.value)}
            className={fieldClass}
          >
            <option value="Monthly">Monthly</option>
          </select>
        </label>
        <label className="block">
          <span className={labelClass}>Currency</span>
          <select
            value={currency}
            onChange={(e) => setCurrency(e.target.value)}
            className={fieldClass}
          >
            <option value="USD">USD</option>
          </select>
        </label>
        <label className="block sm:col-span-2">
          <span className={labelClass}>Pay Groups</span>
          <input type="text" placeholder="[groups]" className={fieldClass} />
        </label>
      </div>
      <p className="mt-3 text-[12.5px] leading-relaxed text-[#4a4a4a]">
        US tax withholding and overtime rules need verified rules or a payroll
        provider.
      </p>
      <PreservedRecordsNote />
    </SectionCard>
  );
}

function NotificationsPanel() {
  const [settings, setSettings] = useState<
    Record<NotificationCategory, { email: boolean; inApp: boolean }>
  >(() =>
    Object.fromEntries(
      notificationCategories.map((category) => [
        category,
        { email: true, inApp: true },
      ]),
    ) as Record<NotificationCategory, { email: boolean; inApp: boolean }>,
  );

  return (
    <SectionCard title="Notification Defaults">
      <ul className="mt-1">
        {notificationCategories.map((category) => {
          const row = settings[category];
          return (
            <li
              key={category}
              className="flex items-center justify-between gap-3 border-b border-card-border py-3"
            >
              <span className="text-[13px] font-semibold text-[#1a1a1a]">
                {category}
              </span>
              <div className="flex items-center gap-4">
                <label className="inline-flex cursor-pointer items-center gap-1.5 text-[12.5px] text-[#1a1a1a]">
                  <input
                    type="checkbox"
                    checked={row.email}
                    onChange={(e) =>
                      setSettings((prev) => ({
                        ...prev,
                        [category]: {
                          ...prev[category],
                          email: e.target.checked,
                        },
                      }))
                    }
                    className="h-4 w-4 accent-[var(--accent)]"
                  />
                  Email
                </label>
                <label className="inline-flex cursor-pointer items-center gap-1.5 text-[12.5px] text-[#1a1a1a]">
                  <input
                    type="checkbox"
                    checked={row.inApp}
                    onChange={(e) =>
                      setSettings((prev) => ({
                        ...prev,
                        [category]: {
                          ...prev[category],
                          inApp: e.target.checked,
                        },
                      }))
                    }
                    className="h-4 w-4 accent-[var(--accent)]"
                  />
                  In-app
                </label>
              </div>
            </li>
          );
        })}
      </ul>
      <PreservedRecordsNote />
    </SectionCard>
  );
}

function DocumentsPanel() {
  return (
    <SectionCard title="Document Types and Templates">
      <div className="mt-3 overflow-x-auto">
        <table className="w-full min-w-[480px] border-collapse text-left">
          <thead>
            <tr className="border-b border-card-border">
              {["Document type", "Required", "Template"].map((col) => (
                <th key={col} className={thClass}>
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {documentTypes.map((row) => (
              <tr
                key={row.type}
                className="border-b border-card-border/80 last:border-b-0"
              >
                <td className={tdClass}>{row.type}</td>
                <td className={tdClass}>{row.required}</td>
                <td className="py-3.5 text-[13px] text-[#1a1a1a]">
                  {row.template}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <button type="button" className={`${addButtonClass} mt-3`}>
        + Add document type
      </button>
      <PreservedRecordsNote />
    </SectionCard>
  );
}

function SecurityPanel() {
  const [requireMfa, setRequireMfa] = useState(true);

  return (
    <SectionCard title="Security">
      <div className="mt-4 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
        <label className="block">
          <span className={labelClass}>Minimum Password Length</span>
          <input type="text" placeholder="[n]" className={fieldClass} />
        </label>
        <label className="block">
          <span className={labelClass}>Session Timeout (min)</span>
          <input type="text" placeholder="[min]" className={fieldClass} />
        </label>
        <label className="block">
          <span className={labelClass}>Failed Attempts Before Lock</span>
          <input type="text" placeholder="[n]" className={fieldClass} />
        </label>
        <label className="block">
          <span className={labelClass}>Lock Duration (min)</span>
          <input type="text" placeholder="[min]" className={fieldClass} />
        </label>
      </div>
      <label className="mt-3.5 inline-flex cursor-pointer items-center gap-2 text-[13px] text-[#1a1a1a]">
        <input
          type="checkbox"
          checked={requireMfa}
          onChange={(e) => setRequireMfa(e.target.checked)}
          className="h-4 w-4 accent-[var(--accent)]"
        />
        Require MFA when supported
      </label>
      <PreservedRecordsNote />
    </SectionCard>
  );
}

export function CompanySettingsView() {
  const [activeSection, setActiveSection] =
    useState<SettingsSection>("Regional Settings");

  return (
    <>
      <PageHeader
        title="Company Settings"
        subtitle="Changes are validated, confirmed when high-impact, and logged"
        actions={
          <button
            type="button"
            className="inline-flex h-9 items-center rounded-[4px] bg-accent px-3.5 text-[12px] font-bold uppercase tracking-[0.05em] text-[#1a1a1a] transition-colors hover:bg-accent-hover"
          >
            Save Changes
          </button>
        }
      />

      <div className="grid grid-cols-1 gap-3 pb-2 lg:grid-cols-[240px_minmax(0,1fr)]">
        <section className="rounded-[4px] border border-card-border bg-card px-3 py-4">
          <h2 className="px-2 text-[12px] font-bold uppercase tracking-[0.06em] text-[#1a1a1a]">
            Sections
          </h2>
          <nav className="mt-2 space-y-0.5">
            {settingsSections.map((section) => {
              const active = section === activeSection;
              return (
                <button
                  key={section}
                  type="button"
                  onClick={() => setActiveSection(section)}
                  className={`flex w-full items-center rounded-[4px] px-2.5 py-2 text-left text-[13px] transition-colors ${
                    active
                      ? "bg-[#f3ecd0] font-semibold text-[#1a1a1a]"
                      : "font-medium text-[#4a4a4a] hover:bg-black/[0.03]"
                  }`}
                >
                  {section}
                </button>
              );
            })}
          </nav>
        </section>

        <div>
          {activeSection === "Company Profile" ? <CompanyProfilePanel /> : null}
          {activeSection === "Regional Settings" ? (
            <RegionalSettingsPanel />
          ) : null}
          {activeSection === "Work Schedules" ? <WorkSchedulesPanel /> : null}
          {activeSection === "Attendance Rules" ? (
            <AttendanceRulesPanel />
          ) : null}
          {activeSection === "Leave Policies" ? <LeavePoliciesPanel /> : null}
          {activeSection === "Payroll Settings" ? (
            <PayrollSettingsPanel />
          ) : null}
          {activeSection === "Notifications" ? <NotificationsPanel /> : null}
          {activeSection === "Documents" ? <DocumentsPanel /> : null}
          {activeSection === "Security" ? <SecurityPanel /> : null}
        </div>
      </div>
    </>
  );
}
