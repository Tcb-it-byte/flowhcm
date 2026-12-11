export type NotificationCategory =
  | "Attendance"
  | "GHL"
  | "Timesheet"
  | "Leave"
  | "Payroll"
  | "Documents"
  | "Profile"
  | "Announcement"
  | "Support"
  | "Security";

export type EmployeeNotification = {
  id: string;
  category: NotificationCategory;
  message: string;
  time: string;
  unread: boolean;
};

export const notificationFilters = [
  "All",
  "Attendance",
  "GHL",
  "Timesheet",
  "Leave",
  "Payroll",
  "Documents",
  "Profile",
  "Announcement",
  "Support",
  "Security",
] as const;

export const employeeNotifications: EmployeeNotification[] = [
  {
    id: "n1",
    category: "Payroll",
    message: "New payslip available: Nov 2026",
    time: "10 min",
    unread: true,
  },
  {
    id: "n2",
    category: "Leave",
    message: "LV-027 approved",
    time: "2 h",
    unread: true,
  },
  {
    id: "n3",
    category: "Timesheet",
    message: "Correction CR-014 received",
    time: "Yesterday",
    unread: false,
  },
  {
    id: "n4",
    category: "Attendance",
    message: "Missing check-out on 09 Dec",
    time: "Yesterday",
    unread: false,
  },
  {
    id: "n5",
    category: "Security",
    message: "New login from a new device",
    time: "08 Dec",
    unread: false,
  },
  {
    id: "n6",
    category: "Support",
    message: "Ticket ST-012 updated",
    time: "07 Dec",
    unread: false,
  },
];

export const notificationFooter =
  "Notifications are event-driven; routine GHL events and sync heartbeats do not notify you.";

export type PreferenceRow = {
  category: string;
  inApp: boolean;
  email: boolean;
};

export const notificationPreferences: PreferenceRow[] = [
  { category: "Attendance", inApp: true, email: false },
  { category: "GHL integration", inApp: true, email: true },
  { category: "Timesheet", inApp: true, email: true },
  { category: "Leave", inApp: true, email: true },
  { category: "Payroll", inApp: true, email: true },
  { category: "Documents", inApp: true, email: false },
  { category: "Profile", inApp: true, email: false },
  { category: "Announcements", inApp: true, email: true },
  { category: "Support", inApp: true, email: true },
  { category: "Security", inApp: true, email: true },
];
