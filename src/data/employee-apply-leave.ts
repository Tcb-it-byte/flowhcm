export const applyLeaveDefaults = {
  leaveType: "Annual leave",
  duration: "Full day",
  startDate: "22 Dec 2026",
  endDate: "24 Dec 2026",
  reason: "Family travel",
  emergencyContact: "Optional",
} as const;

export const applyLeaveBalancePreview = [
  { label: "Annual balance", value: "14 days", emphasize: false },
  { label: "This request", value: "3 days", emphasize: false },
  { label: "After approval", value: "11 days", emphasize: true },
] as const;

export const applyLeaveNote =
  "No overlapping requests. Pending leave is not deducted until approved.";
