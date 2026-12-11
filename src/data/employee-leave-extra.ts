export type LeaveHistoryStatus =
  | "Pending"
  | "Approved"
  | "Rejected"
  | "Cancelled";

export type LeaveHistoryRow = {
  id: string;
  type: string;
  start: string;
  end: string;
  days: number;
  submitted: string;
  status: LeaveHistoryStatus;
  reviewer: string;
  decision: string;
};

export const leaveDialogs = [
  {
    id: "cancel",
    title: "Cancel this request?",
    body: "LV-031 (22–24 Dec) will be withdrawn. Approved leave follows company cancellation policy.",
    cancelLabel: "Keep request",
    confirmLabel: "Cancel request",
  },
  {
    id: "submitted",
    title: "Request submitted",
    body: "LV-031 was sent to HR. You will be notified of the decision.",
    cancelLabel: null,
    confirmLabel: "View request",
  },
  {
    id: "cannot-submit",
    title: "Cannot submit",
    body: "These dates overlap LV-027, or exceed your balance. Change the dates and try again.",
    cancelLabel: null,
    confirmLabel: "Edit dates",
  },
] as const;

export const leaveRequestDetail = {
  id: "LV-031",
  title: "Leave Request LV-031",
  leaveType: "Annual leave",
  duration: "Full day",
  startDate: "22 Dec 2026",
  endDate: "24 Dec 2026",
  days: "3",
  submitted: "08 Dec 2026",
  reason: "Family travel",
  supportingDocument: "None attached",
  emergencyContact: "Provided",
  approval: [
    { label: "Submitted - 08 Dec", tag: "Done", tone: "success" as const },
    { label: "HR review", tag: "Pending", tone: "pending" as const },
    { label: "Decision", tag: "Awaiting", tone: "plain" as const },
  ],
  approvalNote: "Pending leave is not deducted from your balance until approved.",
  hrComments: "No comments yet. You will be notified when HR decides.",
} as const;

export const leaveHistoryFilters = {
  year: "2026",
  leaveType: "All types",
  status: "All statuses",
  dateRange: "01 Jan – 31 Dec",
} as const;

export const leaveHistoryRows: LeaveHistoryRow[] = [
  {
    id: "LV-031",
    type: "Annual",
    start: "22 Dec",
    end: "24 Dec",
    days: 3,
    submitted: "08 Dec",
    status: "Pending",
    reviewer: "—",
    decision: "—",
  },
  {
    id: "LV-027",
    type: "Sick",
    start: "03 Nov",
    end: "03 Nov",
    days: 1,
    submitted: "02 Nov",
    status: "Approved",
    reviewer: "HR - A. Malik",
    decision: "02 Nov",
  },
  {
    id: "LV-019",
    type: "Personal",
    start: "09 Sep",
    end: "09 Sep",
    days: 1,
    submitted: "07 Sep",
    status: "Rejected",
    reviewer: "HR - A. Malik",
    decision: "08 Sep",
  },
  {
    id: "LV-014",
    type: "Emergency",
    start: "18 Jul",
    end: "18 Jul",
    days: 1,
    submitted: "18 Jul",
    status: "Approved",
    reviewer: "HR - A. Malik",
    decision: "18 Jul",
  },
  {
    id: "LV-009",
    type: "Unpaid",
    start: "12 May",
    end: "13 May",
    days: 2,
    submitted: "10 May",
    status: "Cancelled",
    reviewer: "—",
    decision: "—",
  },
];

export const leaveHistoryStatusStyles: Record<LeaveHistoryStatus, string> = {
  Pending: "bg-[#f3ecd0] text-[#7a6b1a]",
  Approved: "bg-[#e8f5e9] text-[#2e7d32]",
  Rejected: "bg-[#3a3a3a] text-white",
  Cancelled: "bg-[#ececec] text-[#616161]",
};

export type CalendarCellKind =
  | "empty"
  | "normal"
  | "rest"
  | "approved"
  | "pending"
  | "holiday";

export type CalendarCell = {
  day: number | null;
  kind: CalendarCellKind;
  label?: string;
};

/** December 2026 starts on Tuesday (Mon-first grid). */
export const leaveCalendarMonth = {
  label: "December 2026",
  weekdays: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"] as const,
  cells: buildDecember2026Cells(),
};

function buildDecember2026Cells(): CalendarCell[] {
  const cells: CalendarCell[] = [];
  // Mon-first: Dec 1 is Tuesday → one leading empty (Mon)
  cells.push({ day: null, kind: "empty" });

  for (let day = 1; day <= 31; day += 1) {
    const date = new Date(Date.UTC(2026, 11, day));
    const jsDay = date.getUTCDay(); // 0 Sun .. 6 Sat
    const isWeekend = jsDay === 0 || jsDay === 6;

    if (day === 14) {
      cells.push({ day, kind: "approved", label: "Approved leave" });
    } else if (day >= 22 && day <= 24) {
      cells.push({ day, kind: "pending", label: "Pending" });
    } else if (day === 25) {
      cells.push({ day, kind: "holiday", label: "Holiday" });
    } else if (isWeekend) {
      cells.push({ day, kind: "rest", label: "Rest day" });
    } else {
      cells.push({ day, kind: "normal" });
    }
  }

  while (cells.length % 7 !== 0) {
    cells.push({ day: null, kind: "empty" });
  }

  return cells;
}

export const leaveCalendarLegend = [
  { label: "Approved leave", badge: "Approved", tone: "success" as const },
  { label: "Pending leave", badge: "Pending", tone: "pending" as const },
  {
    label: "Rejected (personal history)",
    badge: "Rejected",
    tone: "rejected" as const,
  },
  { label: "Holidays", badge: "Holiday", tone: "holiday" as const },
  { label: "Weekly rest days", badge: "Sat · Sun", tone: "rest" as const },
] as const;

export const calendarCellStyles: Record<
  Exclude<CalendarCellKind, "empty" | "normal">,
  string
> = {
  rest: "bg-[#f3f3ee] text-muted",
  approved: "bg-[#e8f5e9] text-[#1a1a1a]",
  pending: "bg-[#f3ecd0] text-[#1a1a1a]",
  holiday: "bg-[#ececec] text-[#1a1a1a]",
};

export const legendBadgeStyles = {
  success: "bg-[#e8f5e9] text-[#2e7d32]",
  pending: "bg-[#f3ecd0] text-[#7a6b1a]",
  rejected: "bg-[#ececec] text-[#616161]",
  holiday: "bg-[#ececec] text-[#616161]",
  rest: "bg-[#f3f3ee] text-muted",
} as const;
