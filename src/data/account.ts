export const accountSessions = [
  {
    device: "Current session",
    lastActive: "Now",
    action: null,
  },
  {
    device: "[Device]",
    lastActive: "[Time]",
    action: "Revoke" as const,
  },
] as const;

export const accountPreferenceDefaults = {
  notifications: "Email and in-app",
  dateTimeDisplay: "MM/DD/YYYY",
  dashboard: "Default layout",
} as const;
