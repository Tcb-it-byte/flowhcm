export type TimesheetStatus = "Approved" | "Pending" | "In progress";

export type TimesheetRow = {
  date: string;
  dateKey: string;
  start: string | null;
  end: string | null;
  breakDuration: string | null;
  netHours: string | null;
  source: string;
  status: TimesheetStatus;
  action: "details" | "correction";
};

export const timesheetMetrics = [
  { label: "Current month", value: "Dec 2026" },
  { label: "Scheduled hours", value: "176h" },
  { label: "Recorded hours", value: "68h 20m" },
  { label: "Approved hours", value: "60h 10m" },
  { label: "Break duration", value: "7h 30m" },
  { label: "Overtime hours", value: "2h 15m" },
  { label: "Pending corrections", value: "1" },
  { label: "Incomplete records", value: "1" },
] as const;

export const timesheetRows: TimesheetRow[] = [
  {
    date: "01 Dec",
    dateKey: "2026-12-01",
    start: "09:00",
    end: "18:00",
    breakDuration: "30 min",
    netHours: "8h 30m",
    source: "GHL",
    status: "Approved",
    action: "details",
  },
  {
    date: "02 Dec",
    dateKey: "2026-12-02",
    start: "09:10",
    end: "18:00",
    breakDuration: "45 min",
    netHours: "8h 05m",
    source: "GHL",
    status: "Pending",
    action: "correction",
  },
  {
    date: "03 Dec",
    dateKey: "2026-12-03",
    start: "09:00",
    end: null,
    breakDuration: null,
    netHours: null,
    source: "GHL",
    status: "In progress",
    action: "details",
  },
  {
    date: "04 Dec",
    dateKey: "2026-12-04",
    start: "09:02",
    end: "18:00",
    breakDuration: "30 min",
    netHours: "8h 28m",
    source: "Manual fallback",
    status: "Pending",
    action: "details",
  },
];

export const timesheetStatusStyles: Record<TimesheetStatus, string> = {
  Approved: "bg-[#e8f5e9] text-[#2e7d32]",
  Pending: "bg-[#f3ecd0] text-[#7a6b1a]",
  "In progress": "bg-[#ececec] text-[#616161]",
};

export const timesheetCorrection = {
  titleDate: "Wed 02 Dec 2026",
  attendanceDate: "02 Dec 2026",
  reasonOption: "Forgot to end break",
  existingStart: "09:10 AM",
  requestedStart: "09:00 AM",
  existingEnd: "06:00 PM",
  requestedEnd: "06:00 PM",
  existingBreak: "1 break · 45 min",
  requestedBreak: "1 break · 30 min",
  reasonDetail: "Break ended at 11:45 but was closed late.",
  workflow: [
    { label: "Submitted", tag: "You", tone: "muted" as const },
    { label: "HR review", tag: "Next", tone: "accent" as const },
    { label: "Approved / Rejected", tag: null, tone: null },
    { label: "Timesheet updated", tag: null, tone: null },
  ],
  footer:
    "Disputed cases escalate to Super Admin. Original records are kept and every approval is audited.",
} as const;
