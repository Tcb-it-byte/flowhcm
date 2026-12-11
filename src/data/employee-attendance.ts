export type TimelineTone = "neutral" | "pending" | "success" | "accent";

export type TimelineEvent = {
  time: string;
  label: string;
  tag: string;
  tone: TimelineTone;
};

export type IdleEvent = {
  range: string;
  duration: string;
  review: "Not reviewed" | "Reviewed";
};

export type HistoryStatus =
  | "Present"
  | "Late"
  | "Incomplete"
  | "Working"
  | "Rest day"
  | "Holiday"
  | "Approved leave";

export type HistoryRow = {
  date: string;
  start: string | null;
  end: string | null;
  breakDuration: string | null;
  netHours: string | null;
  source: string | null;
  status: HistoryStatus;
  canView: boolean;
};

export const ghlToday = {
  statusLabel: "Current status · GHL integrated",
  trackingBadge: "GHL Tracking Active",
  status: "Working",
  shiftLine: "Shift 09:00 – 18:00 · Started 09:00 AM · Last event 11:15 AM",
  sessionSoFar: "4h 40m",
  breaks: "15 min",
  netWorking: "4h 25m",
  footer:
    "Attendance is recorded automatically from GHL. Use Report GHL issue only when an event is missing or wrong.",
  timeline: [
    { time: "09:00 AM", label: "Day started", tag: "GHL · Received", tone: "neutral" },
    { time: "11:00 AM", label: "Break started", tag: "GHL · Received", tone: "neutral" },
    { time: "11:15 AM", label: "Break ended", tag: "GHL · Received", tone: "neutral" },
    { time: "01:30 PM", label: "Break started", tag: "Pending", tone: "pending" },
  ] satisfies TimelineEvent[],
  idleEvents: [
    { range: "10:20 – 10:34 AM", duration: "14 min", review: "Not reviewed" },
    { range: "12:05 – 12:11 PM", duration: "6 min", review: "Reviewed" },
  ] satisfies IdleEvent[],
  trackingDetails: [
    { label: "Method", value: "GHL integrated" },
    { label: "GPS / location", value: "Never requested" },
  ],
} as const;

export const manualToday = {
  statusLabel: "Current status · Manual attendance",
  status: "Working",
  netWorking: "4h 41m",
  shiftLine: "Shift 09:00 – 18:00 · Started 09:02 AM",
  breaks: "15 min",
  actions: [
    { label: "Start My Day", state: "disabled" },
    { label: "Start Break", state: "primary" },
    { label: "End Break", state: "disabled" },
    { label: "End My Day", state: "outline" },
  ] as const,
  timeline: [
    { time: "09:02 AM", label: "Day started", tag: "Manual", tone: "success" },
    { time: "11:00 AM", label: "Break started", tag: "Manual", tone: "success" },
    { time: "11:15 AM", label: "Break ended", tag: "Manual", tone: "success" },
  ] satisfies TimelineEvent[],
  howItWorks: [
    { label: "Tracking method", value: "Employee Portal" },
    { label: "Breaks", value: "Unlimited, one at a time" },
    { label: "GPS / location", value: "Never requested" },
    { label: "Idle tracking", value: "Not available (manual)" },
  ],
} as const;

export const reportGhlIssue = {
  banner:
    "GHL synchronization issue reported. You can record attendance manually now; HR will review your report. You stay assigned to GHL tracking.",
  category: "Missing start-day event",
  affectedDate: "11 Dec 2026",
  issueTime: "09:00 AM",
  missingEventType: "day_started",
  description: "Start-day event did not appear after my 9:00 login.",
  fallbackActions: [
    { label: "Start My Day", state: "primary" },
    { label: "Start Break", state: "disabled" },
    { label: "End My Day", state: "disabled" },
  ] as const,
  timeline: [
    { time: "09:00 AM", label: "Day started", tag: "Manual fallback", tone: "accent" },
    { time: "11:00 AM", label: "Break started", tag: "GHL", tone: "neutral" },
    { time: "11:15 AM", label: "Break ended", tag: "GHL", tone: "neutral" },
  ] satisfies TimelineEvent[],
} as const;

export const attendanceHistoryFilters = {
  month: "December 2026",
  dateRange: "01 Dec – 31 Dec",
  status: "All statuses",
  source: "All sources",
} as const;

export const attendanceHistoryRows: HistoryRow[] = [
  {
    date: "Mon 07 Dec",
    start: "09:00",
    end: "18:00",
    breakDuration: "45 min",
    netHours: "8h 15m",
    source: "GHL",
    status: "Present",
    canView: true,
  },
  {
    date: "Tue 08 Dec",
    start: "09:18",
    end: "18:02",
    breakDuration: "30 min",
    netHours: "8h 14m",
    source: "GHL",
    status: "Late",
    canView: true,
  },
  {
    date: "Wed 09 Dec",
    start: "09:00",
    end: null,
    breakDuration: "15 min",
    netHours: "4h 20m",
    source: "Manual fallback",
    status: "Incomplete",
    canView: true,
  },
  {
    date: "Thu 10 Dec",
    start: "09:00",
    end: null,
    breakDuration: "15 min",
    netHours: "4h 35m",
    source: "GHL",
    status: "Working",
    canView: true,
  },
  {
    date: "Fri 11 Dec",
    start: null,
    end: null,
    breakDuration: null,
    netHours: null,
    source: null,
    status: "Rest day",
    canView: false,
  },
  {
    date: "Sat 12 Dec",
    start: null,
    end: null,
    breakDuration: null,
    netHours: null,
    source: null,
    status: "Holiday",
    canView: false,
  },
  {
    date: "Mon 14 Dec",
    start: null,
    end: null,
    breakDuration: null,
    netHours: null,
    source: null,
    status: "Approved leave",
    canView: false,
  },
  {
    date: "Tue 15 Dec",
    start: "08:58",
    end: "17:55",
    breakDuration: "40 min",
    netHours: "8h 17m",
    source: "GHL",
    status: "Present",
    canView: true,
  },
];

export const historyStatusStyles: Record<HistoryStatus, string> = {
  Present: "bg-[#e8f5e9] text-[#2e7d32]",
  Late: "bg-[#f3ecd0] text-[#7a6b1a]",
  Incomplete: "bg-[#efe6b8] text-[#6f5f12]",
  Working: "bg-[#ececec] text-[#616161]",
  "Rest day": "bg-[#f3f3ee] text-[#6b6b6b]",
  Holiday: "bg-[#f3f3ee] text-[#6b6b6b]",
  "Approved leave": "bg-[#e4f3ef] text-[#1f6b57]",
};

export const timelineTagStyles: Record<TimelineTone, string> = {
  neutral: "bg-[#ececec] text-[#616161]",
  pending: "bg-[#f3ecd0] text-[#7a6b1a]",
  success: "bg-[#e8f5e9] text-[#2e7d32]",
  accent: "bg-[#f3ecd0] text-[#7a6b1a]",
};
