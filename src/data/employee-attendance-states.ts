export type ManualActionState = "primary" | "outline" | "disabled";

export type ManualAttendanceStateCard = {
  id: string;
  state: string;
  badge: string;
  badgeTone: "ready" | "working" | "break" | "completed";
  detail: string;
  actions: {
    label: string;
    state: ManualActionState;
  }[];
};

export const manualAttendanceStates: ManualAttendanceStateCard[] = [
  {
    id: "not-started",
    state: "Not Started",
    badge: "Ready",
    badgeTone: "ready",
    detail: "Shift 09:00 – 18:00 · No work session yet.",
    actions: [
      { label: "Start My Day", state: "primary" },
      { label: "Start Break", state: "disabled" },
      { label: "End Break", state: "disabled" },
      { label: "End My Day", state: "disabled" },
    ],
  },
  {
    id: "working",
    state: "Working",
    badge: "Working",
    badgeTone: "working",
    detail: "Started 09:02 · Net 4h 41m",
    actions: [
      { label: "Start My Day", state: "disabled" },
      { label: "Start Break", state: "primary" },
      { label: "End Break", state: "disabled" },
      { label: "End My Day", state: "outline" },
    ],
  },
  {
    id: "on-break",
    state: "On Break",
    badge: "On break",
    badgeTone: "break",
    detail: "Break started 11:00 · 08 min so far",
    actions: [
      { label: "Start My Day", state: "disabled" },
      { label: "Start Break", state: "disabled" },
      { label: "End Break", state: "primary" },
      { label: "End My Day", state: "disabled" },
    ],
  },
  {
    id: "completed",
    state: "Completed",
    badge: "Completed",
    badgeTone: "completed",
    detail: "Day ended 18:00 · Net 8h 28m · Breaks 30 min",
    actions: [
      { label: "Start My Day", state: "disabled" },
      { label: "Start Break", state: "disabled" },
      { label: "End Break", state: "disabled" },
      { label: "End My Day", state: "disabled" },
    ],
  },
];

export const attendanceStateBadgeStyles: Record<
  ManualAttendanceStateCard["badgeTone"],
  string
> = {
  ready: "bg-[#ececec] text-[#424242]",
  working: "bg-[#e8f5e9] text-[#2e7d32]",
  break: "bg-[#f3ecd0] text-[#7a6b1a]",
  completed: "bg-[#ececec] text-[#616161]",
};

export const attendanceStatesNote =
  "Only one break can be active; an open break must be closed before ending the day.";
