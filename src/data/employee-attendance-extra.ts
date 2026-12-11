export type IdleReviewStatus = "Not reviewed" | "Reviewed" | "Under HR review";

export type IdleSummaryRow = {
  date: string;
  idleStart: string;
  idleEnd: string;
  duration: string;
  source: string;
  reviewStatus: IdleReviewStatus;
};

export const idleSummaryRows: IdleSummaryRow[] = [
  {
    date: "11 Dec",
    idleStart: "10:20 AM",
    idleEnd: "10:34 AM",
    duration: "14 min",
    source: "GHL idle event",
    reviewStatus: "Not reviewed",
  },
  {
    date: "11 Dec",
    idleStart: "12:05 PM",
    idleEnd: "12:11 PM",
    duration: "6 min",
    source: "GHL idle event",
    reviewStatus: "Reviewed",
  },
  {
    date: "10 Dec",
    idleStart: "03:05 PM",
    idleEnd: "03:12 PM",
    duration: "7 min",
    source: "GHL idle event",
    reviewStatus: "Under HR review",
  },
  {
    date: "09 Dec",
    idleStart: "11:40 AM",
    idleEnd: "11:52 AM",
    duration: "12 min",
    source: "GHL idle event",
    reviewStatus: "Reviewed",
  },
];

export const idleReviewStyles: Record<IdleReviewStatus, string> = {
  "Not reviewed": "bg-[#ececec] text-[#616161]",
  Reviewed: "bg-[#e8f5e9] text-[#2e7d32]",
  "Under HR review": "bg-[#f3ecd0] text-[#7a6b1a]",
};

export const idlePolicyPoints = [
  "Separate from break time",
  "Not automatically absence",
  "No automatic salary deduction",
  "Missing events do not mean continuous activity",
  "Manual-attendance employees have no idle tracking",
] as const;

export type DetailProcessing = "Received" | "Flagged";

export type AttendanceDetailEvent = {
  time: string;
  event: string;
  source: string;
  processing: DetailProcessing;
};

export const attendanceDetail = {
  title: "Attendance • Tue 08 Dec 2026",
  dateKey: "2026-12-08",
  events: [
    {
      time: "09:14 AM",
      event: "Day started",
      source: "GHL",
      processing: "Received",
    },
    {
      time: "11:00 AM",
      event: "Break started",
      source: "GHL",
      processing: "Received",
    },
    {
      time: "11:20 AM",
      event: "Break ended",
      source: "GHL",
      processing: "Received",
    },
    {
      time: "01:30 PM",
      event: "Break started",
      source: "Manual fallback",
      processing: "Flagged",
    },
    {
      time: "02:10 PM",
      event: "Break ended",
      source: "Manual fallback",
      processing: "Flagged",
    },
    {
      time: "06:02 PM",
      event: "Day ended",
      source: "GHL",
      processing: "Received",
    },
  ] satisfies AttendanceDetailEvent[],
  adjustments: [
    {
      label: "No HR adjustment on this record",
      tag: "Original kept",
      tone: "success" as const,
    },
    {
      label: "Correction CR-014 · break end 02:10 PM → 02:00 PM",
      tag: "Pending HR review",
      tone: "pending" as const,
    },
  ],
  summary: {
    scheduledShift: "09:00 – 18:00",
    breakIntervals: "2 • 60 min",
    netWorkingHours: "7h 48m",
    finalStatus: "Late",
  },
  idle: {
    range: "03:05 – 03:12 PM",
    duration: "7 min",
    note: "Idle is not deducted as a break.",
  },
  note: "Overlap between a fallback break and a GHL event is flagged for HR. Approved records cannot be overwritten.",
} as const;

export const detailProcessingStyles: Record<DetailProcessing, string> = {
  Received: "bg-[#ececec] text-[#616161]",
  Flagged: "bg-[#f3ecd0] text-[#7a6b1a]",
};

export const attendanceDialogs = [
  {
    id: "start-day",
    title: "Start your day?",
    body: "Starts your work session at 09:02 AM. Manual attendance only; no location is requested.",
    cancelLabel: "Cancel",
    confirmLabel: "Start my day",
  },
  {
    id: "end-day",
    title: "End your day?",
    body: "You have an active break. Close it first, or ask HR to authorize a correction.",
    cancelLabel: "Go back",
    confirmLabel: "End break first",
  },
  {
    id: "issue-reported",
    title: "Issue reported",
    body: "Report GHL-021 was sent to HR. Temporary Manual Mode is available now.",
    cancelLabel: "View status",
    confirmLabel: "Use manual mode",
  },
] as const;
