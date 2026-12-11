export type CalendarDayStatus =
  | "P"
  | "Late"
  | "Abs"
  | "Lv"
  | "Hol"
  | "Inc"
  | "rest"
  | "empty"
  | "plain";

export type CalendarDay = {
  day: number | null;
  status: CalendarDayStatus;
};

/** December 2026 starts on Tuesday */
export const attendanceCalendarMonth = "Dec 2026";

export const attendanceCalendarDays: CalendarDay[] = [
  { day: null, status: "empty" },
  { day: 1, status: "P" },
  { day: 2, status: "P" },
  { day: 3, status: "Late" },
  { day: 4, status: "P" },
  { day: 5, status: "rest" },
  { day: 6, status: "rest" },
  { day: 7, status: "P" },
  { day: 8, status: "Late" },
  { day: 9, status: "Inc" },
  { day: 10, status: "P" },
  { day: 11, status: "P" },
  { day: 12, status: "rest" },
  { day: 13, status: "rest" },
  { day: 14, status: "Lv" },
  { day: 15, status: "Abs" },
  { day: 16, status: "plain" },
  { day: 17, status: "plain" },
  { day: 18, status: "plain" },
  { day: 19, status: "rest" },
  { day: 20, status: "rest" },
  { day: 21, status: "plain" },
  { day: 22, status: "plain" },
  { day: 23, status: "plain" },
  { day: 24, status: "plain" },
  { day: 25, status: "Hol" },
  { day: 26, status: "rest" },
  { day: 27, status: "rest" },
  { day: 28, status: "plain" },
  { day: 29, status: "plain" },
  { day: 30, status: "plain" },
  { day: 31, status: "plain" },
  { day: null, status: "empty" },
  { day: null, status: "empty" },
  { day: null, status: "empty" },
];

export const calendarStatusStyles: Record<
  Exclude<CalendarDayStatus, "empty" | "plain" | "rest">,
  string
> = {
  P: "bg-[#e8f5e9] text-[#2e7d32]",
  Late: "bg-[#f3ecd0] text-[#7a6b1a]",
  Inc: "bg-[#f3ecd0] text-[#7a6b1a]",
  Abs: "bg-[#fdecea] text-[#c62828]",
  Lv: "bg-[#e3f2fd] text-[#1565c0]",
  Hol: "bg-[#ececec] text-[#616161]",
};

export const calendarLegend =
  "P present · Late · Abs absent · Lv approved leave · Hol holiday · Inc incomplete · shaded = rest day";

export const dashboardLeaveSummary = [
  { label: "Available balance", value: "14 days" },
  { label: "Pending requests", value: "1" },
  { label: "Recently approved", value: "LV-027 · 03 Nov" },
] as const;

export const dashboardPayrollSummary = {
  period: "Nov 2026",
  detail: "Latest payslip · Paid 30 Nov",
} as const;

export const dashboardRecentActivity = [
  { label: "Day started via GHL", time: "09:00" },
  { label: "Leave LV-027 approved", time: "2 h ago" },
  { label: "Correction CR-014 submitted", time: "Yesterday" },
  { label: "Document requested by HR", time: "07 Dec" },
] as const;

export const dashboardLowerAnnouncements = [
  {
    id: "d1",
    title: "Winter site safety briefing",
    description: "Acknowledgement required",
    category: "Safety",
    priority: "High" as const,
    dates: "09 Dec · exp 31 Dec",
    status: "Unread" as const,
  },
  {
    id: "d2",
    title: "Holiday payroll schedule",
    description: "Year-end dates",
    category: "Payroll",
    priority: "Normal" as const,
    dates: "07 Dec · exp 31 Dec",
    status: "Read" as const,
  },
];
