export const settingsSections = [
  "Company Profile",
  "Regional Settings",
  "Work Schedules",
  "Attendance Rules",
  "Leave Policies",
  "Payroll Settings",
  "Notifications",
  "Documents",
  "Security",
] as const;

export type SettingsSection = (typeof settingsSections)[number];

export const regionalSettingsDefaults = {
  country: "United States",
  timezone: "America/Chicago",
  dateFormat: "MM/DD/YYYY",
  currency: "USD",
} as const;
