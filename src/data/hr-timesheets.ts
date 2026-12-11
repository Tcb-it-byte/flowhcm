export const hrTimesheetMetrics = [
  { label: "Scheduled hours", value: "8,448h" },
  { label: "Recorded hours", value: "8,210h" },
  { label: "Approved hours", value: "7,640h" },
  { label: "Overtime hours", value: "112h" },
  {
    label: "Incomplete timesheets",
    value: "6",
    badge: { label: "Review", tone: "warning" as const },
  },
  { label: "Pending corrections", value: "4" },
  { label: "With exceptions", value: "9" },
  { label: "Reviewed", value: "31 / 48" },
];

export type HrTimesheetRow = {
  id: string;
  employee: string;
  scheduled: string;
  recorded: string;
  breaks: string;
  overtime: string;
  status: "Approved" | "Pending" | "Incomplete";
};

export const hrTimesheetRows: HrTimesheetRow[] = [
  {
    id: "EMP-0101",
    employee: "John Smith",
    scheduled: "176h",
    recorded: "174h",
    breaks: "10h",
    overtime: "0h",
    status: "Approved",
  },
  {
    id: "EMP-0108",
    employee: "Ahmed Ali",
    scheduled: "176h",
    recorded: "182h",
    breaks: "12h",
    overtime: "6h",
    status: "Pending",
  },
  {
    id: "EMP-0142",
    employee: "Sarah Khan",
    scheduled: "176h",
    recorded: "160h",
    breaks: "8h",
    overtime: "0h",
    status: "Incomplete",
  },
  {
    id: "EMP-0115",
    employee: "Bilal Raza",
    scheduled: "176h",
    recorded: "170h",
    breaks: "9h",
    overtime: "0h",
    status: "Pending",
  },
];

export type HrTimesheetCorrection = {
  id: string;
  employee: string;
  date: string;
  existing: string;
  requested: string;
  status: "Pending" | "Approved" | "Rejected";
};

export const hrTimesheetCorrections: HrTimesheetCorrection[] = [
  {
    id: "CR-014",
    employee: "Sarah Khan",
    date: "02 Dec",
    existing: "Break 45m",
    requested: "Break 30m",
    status: "Pending",
  },
  {
    id: "CR-011",
    employee: "Ahmed Ali",
    date: "27 Nov",
    existing: "End 17:30",
    requested: "End 18:00",
    status: "Approved",
  },
  {
    id: "CR-009",
    employee: "Bilal Raza",
    date: "25 Nov",
    existing: "Start 09:30",
    requested: "Start 09:00",
    status: "Rejected",
  },
];

export const hrAttendanceTimesheetDialogs = [
  {
    id: "approve",
    title: "Approve correction?",
    body: "Records the adjustment with your reason. Originals stay on file.",
    cancelLabel: "Cancel",
    confirmLabel: "Approve",
  },
  {
    id: "reject",
    title: "Reject correction",
    body: "A reason is required and is sent to the employee.",
    cancelLabel: "Cancel",
    confirmLabel: "Reject",
  },
  {
    id: "close-fallback",
    title: "Close fallback period?",
    body: "Employee returns to GHL tracking. Manual history is kept.",
    cancelLabel: "Cancel",
    confirmLabel: "Close",
  },
  {
    id: "escalate",
    title: "Escalate to Super Admin",
    body: "Disputed cases go to management with your notes.",
    cancelLabel: "Cancel",
    confirmLabel: "Escalate",
  },
  {
    id: "mark-reviewed",
    title: "Mark reviewed",
    body: "Locks your review of this timesheet for payroll preparation.",
    cancelLabel: "Cancel",
    confirmLabel: "Mark reviewed",
  },
] as const;

export const hrTimesheetDetail = {
  id: "EMP-0142",
  title: "Timesheet · Sarah Khan · Dec 2026",
  metrics: [
    { label: "Scheduled", value: "176h" },
    { label: "Recorded", value: "160h" },
    { label: "Breaks", value: "8h" },
    { label: "Overtime", value: "0h" },
  ],
  days: [
    {
      date: "01 Dec",
      startEnd: "09:05 – 18:02",
      break: "45m",
      net: "8h 12m",
      source: "GHL",
      idle: "6m",
      status: "Approved" as const,
    },
    {
      date: "02 Dec",
      startEnd: "09:00 – 18:00",
      break: "40m",
      net: "8h 20m",
      source: "GHL",
      idle: "—",
      status: "Approved" as const,
    },
    {
      date: "03 Dec",
      startEnd: "09:12 – —",
      break: "—",
      net: "—",
      source: "GHL",
      idle: "—",
      status: "Missing" as const,
    },
    {
      date: "04 Dec",
      startEnd: "09:08 – 18:05",
      break: "50m",
      net: "8h 07m",
      source: "Manual fallback",
      idle: "—",
      status: "Pending" as const,
    },
    {
      date: "05 Dec",
      startEnd: "09:00 – 17:55",
      break: "35m",
      net: "8h 20m",
      source: "GHL",
      idle: "4m",
      status: "Approved" as const,
    },
  ],
  missingAttendance: ["03 Dec · no end event"],
};
