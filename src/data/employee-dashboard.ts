export type EmployeeMetric = {
  label: string;
  value: string;
  badge?: {
    label: string;
    tone: "success" | "neutral";
  };
};

export type AttendanceEvent = {
  time: string;
  label: string;
  source: string;
};

export type EmployeeAnnouncement = {
  id: string;
  title: string;
  tag: string;
  tagTone: "accent" | "muted";
};

export const employeeDashboardProfile = {
  firstName: "Sarah",
  fullName: "Sarah Khan",
  initials: "SK",
  employeeNo: "EMP-0142",
  role: "Site Coordinator, Operations",
  greeting: "Good Morning, Sarah",
  workspaceLine:
    "Welcome to your Crescent Builders workspace • Fri, 11 Dec 2026 • EMP-0142 • Site Coordinator, Operations",
} as const;

export const employeeMetrics: EmployeeMetric[] = [
  {
    label: "Today's status",
    value: "Working",
    badge: { label: "GHL tracking active", tone: "success" },
  },
  { label: "Today's working hours", value: "4h 35m" },
  { label: "Today's breaks", value: "15 min" },
  { label: "Monthly attendance", value: "8 days" },
  { label: "Monthly working hours", value: "68h 20m" },
  { label: "Leave balance", value: "14 days" },
  { label: "Pending leave", value: "1 request" },
  {
    label: "Latest payslip",
    value: "Nov 2026",
    badge: { label: "Published", tone: "success" },
  },
];

export const todayAttendanceEvents: AttendanceEvent[] = [
  { time: "09:00 AM", label: "Day started", source: "GHL" },
  { time: "11:00 AM", label: "Break started", source: "GHL" },
  { time: "11:15 AM", label: "Break ended", source: "GHL" },
];

export const employeeQuickActions = [
  { href: "/employee/leave/apply", label: "Apply for leave" },
  { href: "/employee/timesheets", label: "View timesheet" },
  { href: "/employee/payroll", label: "View payslip" },
  { href: "/employee/support", label: "Open support request" },
] as const;

export const employeeAnnouncements: EmployeeAnnouncement[] = [
  {
    id: "1",
    title: "Winter site safety briefing",
    tag: "Ack required",
    tagTone: "accent",
  },
  {
    id: "2",
    title: "Holiday payroll schedule",
    tag: "Unread",
    tagTone: "muted",
  },
];
