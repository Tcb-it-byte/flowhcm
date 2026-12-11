export const hrAttendanceMetrics = [
  { label: "Present today", value: "38" },
  { label: "Absent today", value: "6" },
  { label: "Late arrivals", value: "5" },
  { label: "On break", value: "3" },
  {
    label: "Incomplete sessions",
    value: "2",
    badge: { label: "Review", tone: "warning" as const },
  },
  { label: "Attendance exceptions", value: "4" },
  {
    label: "GHL sync issues",
    value: "1",
    badge: { label: "Review", tone: "warning" as const },
  },
  { label: "Fallback employees", value: "1" },
];

export const hrAttendanceNeedsAttention = [
  {
    name: "Sarah Khan",
    issue: "Missing start-day event",
    href: "/hr/attendance/issues/GHL-021",
  },
  {
    name: "Bilal Raza",
    issue: "Incomplete check-out",
    href: "/hr/attendance/issues/GHL-020",
  },
  {
    name: "Unmapped GHL event",
    issue: "user ghl-••77",
    href: "/hr/attendance/ghl",
  },
  {
    name: "Maria Lopez",
    issue: "Missing break end",
    href: "/hr/attendance/issues/GHL-019",
  },
];

export const hrTrackingMix = [
  { label: "GHL", count: 34, color: "#b5a31e" },
  { label: "Fallback", count: 3, color: "#d5d5ce" },
  { label: "Manual", count: 11, color: "#3a3a3a" },
] as const;

export type HrDailyAttendanceStatus =
  | "Complete"
  | "Working"
  | "Incomplete"
  | "Late"
  | "Absent";

export type HrDailyAttendanceRow = {
  id: string;
  name: string;
  initials: string;
  start: string;
  end: string;
  breaks: string;
  netHours: string;
  source: "GHL" | "Manual" | "Manual fallback";
  status: HrDailyAttendanceStatus;
};

export const hrDailyAttendanceDate = "12 Dec 2026";
export const hrDailyAttendanceHeading = "Attendance · Sat 12 Dec 2026";

export const hrDailyAttendanceFilters = {
  date: "12 Dec 2026",
  employees: ["All", "Sarah Khan", "Ahmed Ali", "John Smith", "Maria Lopez"],
  departments: ["All", "Operations", "Construction / Field", "Finance"],
  statuses: ["All", "Complete", "Working", "Incomplete", "Late", "Absent"],
  sources: ["GHL / Manual", "GHL", "Manual", "Manual fallback"],
  fallback: ["Any", "Yes", "No"],
  incomplete: ["Any", "Yes", "No"],
} as const;

export const hrDailyAttendanceRows: HrDailyAttendanceRow[] = [
  {
    id: "EMP-0142",
    name: "Sarah Khan",
    initials: "SK",
    start: "09:00",
    end: "—",
    breaks: "15m",
    netHours: "4h 41m",
    source: "GHL",
    status: "Working",
  },
  {
    id: "EMP-0107",
    name: "John Smith",
    initials: "JS",
    start: "08:55",
    end: "18:02",
    breaks: "30m",
    netHours: "8h 37m",
    source: "GHL",
    status: "Complete",
  },
  {
    id: "EMP-0121",
    name: "Ahmed Ali",
    initials: "AA",
    start: "09:18",
    end: "18:05",
    breaks: "25m",
    netHours: "8h 22m",
    source: "Manual",
    status: "Late",
  },
  {
    id: "EMP-0156",
    name: "Maria Lopez",
    initials: "ML",
    start: "09:00",
    end: "—",
    breaks: "—",
    netHours: "—",
    source: "Manual fallback",
    status: "Incomplete",
  },
  {
    id: "EMP-0098",
    name: "Bilal Raza",
    initials: "BR",
    start: "—",
    end: "—",
    breaks: "—",
    netHours: "—",
    source: "GHL",
    status: "Absent",
  },
];

export const hrAttendanceIssueFilters = {
  statuses: ["Open", "HR verifying", "Resolved", "All"],
  categories: ["All", "Missing start-day", "Missing end-day", "Missing break", "Connection failure"],
  dates: ["Any", "Today", "Last 7 days", "This month"],
  fallback: ["All", "Active", "None", "Closed"],
} as const;

export type HrIssueReport = {
  id: string;
  employee: string;
  category: string;
  affectedDate: string;
  missingEvent: string;
  reported: string;
  fallback: "Active" | "None" | "Closed";
  status: "HR verifying" | "Open" | "Resolved";
};

export const hrAttendanceIssues: HrIssueReport[] = [
  {
    id: "GHL-021",
    employee: "Sarah Khan",
    category: "Missing start-day",
    affectedDate: "11 Dec",
    missingEvent: "day_started",
    reported: "09:20",
    fallback: "Active",
    status: "HR verifying",
  },
  {
    id: "GHL-020",
    employee: "Bilal Raza",
    category: "Missing end-day",
    affectedDate: "10 Dec",
    missingEvent: "day_ended",
    reported: "18:40",
    fallback: "None",
    status: "Open",
  },
  {
    id: "GHL-019",
    employee: "Maria Lopez",
    category: "Missing break",
    affectedDate: "09 Dec",
    missingEvent: "break_ended",
    reported: "15:00",
    fallback: "Closed",
    status: "Resolved",
  },
  {
    id: "GHL-017",
    employee: "Sarah Khan",
    category: "Connection failure",
    affectedDate: "24 Nov",
    missingEvent: "—",
    reported: "10:05",
    fallback: "Closed",
    status: "Resolved",
  },
];

export const hrIssueDetail = {
  id: "GHL-021",
  report: {
    employee: "Sarah Khan · EMP-0142",
    category: "Missing start-day event",
    affectedDate: "11 Dec 2026",
    approxTime: "09:00 AM",
    reported: "11 Dec 09:20",
    fallback: "Active",
    note: "Start-day event did not appear after my 9:00 login. Screenshot attached.",
  },
  investigation: [
    { label: "GHL records for 11 Dec", value: "3 events" },
    { label: "Original webhook events", value: "No day_started" },
    { label: "Manual fallback entries", value: "Day started 09:20" },
    {
      label: "Overlap detected",
      value: "Delayed GHL event 10:30",
      badge: true,
    },
  ],
};

export const hrGhlMetrics = [
  { label: "GHL employees", value: "37" },
  {
    label: "Integration status",
    value: "Active",
    badge: { label: "Healthy", tone: "success" as const },
  },
  { label: "Last received event", value: "12:41" },
  { label: "Missing events", value: "2" },
  {
    label: "Failed processing",
    value: "1",
    badge: { label: "Review", tone: "warning" as const },
  },
  {
    label: "Unmapped events",
    value: "1",
    badge: { label: "Quarantined", tone: "warning" as const },
  },
  { label: "Duplicate alerts", value: "3" },
  { label: "Pending reconciliation", value: "1" },
];

export const hrGhlEventHistory = [
  {
    event: "Day Started",
    employee: "John Smith",
    time: "08:55",
    source: "GHL",
    processing: "Processed" as const,
  },
  {
    event: "Break Started",
    employee: "Bilal Raza",
    time: "11:02",
    source: "GHL",
    processing: "Processed" as const,
  },
  {
    event: "Idle Started",
    employee: "John Smith",
    time: "11:40",
    source: "GHL",
    processing: "Processed" as const,
  },
  {
    event: "Break Ended",
    employee: "Bilal Raza",
    time: "11:17",
    source: "GHL",
    processing: "Processed" as const,
  },
  {
    event: "Day Started",
    employee: "ghl-••77",
    time: "09:31",
    source: "GHL",
    processing: "Quarantined" as const,
  },
];

export const hrGhlLimits = [
  "Cannot see secrets or endpoints",
  "Cannot change webhook settings",
  "Cannot alter original payloads",
  "Can investigate and authorize adjustments",
] as const;

export const hrFallbackEmployees = [
  {
    employee: "Sarah Khan",
    since: "11 Dec 09:20",
    manualEvents: "1",
    ghlRestored: "Not yet",
    status: "Active",
  },
];

export const hrFallbackManualEvents = [
  { time: "09:20", label: "Day started", badge: "Manual fallback" },
];

export const hrFallbackDelayedEvents = [
  {
    time: "10:30",
    label: "day_started (received late)",
    badge: "Overlap flagged",
  },
];

export const hrAttendanceDayDetail = {
  employeeId: "EMP-0142",
  title: "Attendance · Sarah Khan · Tue 08 Dec",
  employee: {
    name: "Sarah Khan · EMP-0142",
    method: "GHL integrated",
    shift: "09:00 – 18:00",
    ghlSync: "Synced",
  },
  summary: {
    netWorkingHours: "8h 03m",
    breakIntervals: "2 · 45 min",
    idleEvents: "1 · 7 min",
    finalStatus: "Late",
  },
  events: [
    {
      time: "09:14",
      event: "Day started",
      source: "GHL",
      processing: "Processed" as const,
    },
    {
      time: "11:00",
      event: "Break started",
      source: "GHL",
      processing: "Processed" as const,
    },
    {
      time: "11:20",
      event: "Break ended",
      source: "GHL",
      processing: "Processed" as const,
    },
    {
      time: "13:30",
      event: "Break started",
      source: "Manual fallback",
      processing: "Flagged" as const,
    },
    {
      time: "14:10",
      event: "Break ended",
      source: "Manual fallback",
      processing: "Flagged" as const,
    },
    {
      time: "18:02",
      event: "Day ended",
      source: "GHL",
      processing: "Processed" as const,
    },
  ],
  related: [
    { label: "Issue GHL-017", status: "Resolved" as const },
    { label: "Correction CR-014", status: "Pending" as const },
    { label: "Approval history", status: "None yet" as const },
  ],
};

export const hrCorrectionWorkflow = [
  { label: "Employee Report", active: false },
  { label: "HR Verification", active: true },
  { label: "HR Decision", active: false },
  { label: "Approved Adjustment", active: false },
  { label: "Updated Summary", active: false },
] as const;

export type HrCorrectionRequest = {
  id: string;
  employee: string;
  date: string;
  correction: string;
  submitted: string;
  status: "Pending" | "Approved" | "Rejected";
};

export const hrCorrectionRequests: HrCorrectionRequest[] = [
  {
    id: "CR-014",
    employee: "Sarah Khan",
    date: "08 Dec",
    correction: "Break end 14:10 → 14:00",
    submitted: "09 Dec",
    status: "Pending",
  },
  {
    id: "CR-013",
    employee: "Bilal Raza",
    date: "10 Dec",
    correction: "Missing check-out → 18:00",
    submitted: "10 Dec",
    status: "Pending",
  },
  {
    id: "CR-012",
    employee: "Maria Lopez",
    date: "09 Dec",
    correction: "Missing break end",
    submitted: "09 Dec",
    status: "Approved",
  },
  {
    id: "CR-010",
    employee: "Ayesha Noor",
    date: "08 Dec",
    correction: "Classification: late → present",
    submitted: "08 Dec",
    status: "Rejected",
  },
];

export const hrCorrectionDetail = {
  id: "CR-014",
  comparison: [
    {
      field: "Break end",
      original: "14:10",
      requested: "14:00",
      approved: "—",
    },
    {
      field: "Net hours",
      original: "8h 03m",
      requested: "8h 13m",
      approved: "—",
    },
    {
      field: "Status",
      original: "Late",
      requested: "Late",
      approved: "—",
    },
  ],
  details: [
    { label: "Employee", value: "Sarah Khan" },
    { label: "Reason", value: "Returned early; closed late" },
    { label: "Submitted", value: "09 Dec" },
    { label: "Reviewer", value: "Fatima Ali (you)" },
  ],
};

export type HrExceptionRow = {
  type: string;
  employee: string;
  date: string;
  detail: string;
  status: "Open" | "Quarantined" | "Noted";
};

export const hrAttendanceExceptions: HrExceptionRow[] = [
  {
    type: "Incomplete session",
    employee: "Bilal Raza",
    date: "10 Dec",
    detail: "No end-day event",
    status: "Open",
  },
  {
    type: "Missing check-out",
    employee: "Maria Lopez",
    date: "09 Dec",
    detail: "No day end",
    status: "Open",
  },
  {
    type: "Unmapped GHL event",
    employee: "ghl-•••77",
    date: "12 Dec",
    detail: "No employee mapping",
    status: "Quarantined",
  },
  {
    type: "Late arrival",
    employee: "Ayesha Noor",
    date: "12 Dec",
    detail: "09:20 vs 09:00",
    status: "Noted",
  },
];
