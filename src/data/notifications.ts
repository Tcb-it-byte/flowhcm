export type NotificationCategory =
  | "Payroll"
  | "Security"
  | "Leave"
  | "Attendance"
  | "HR activity"
  | "Employee activity"
  | "System";

export type NotificationItem = {
  id: string;
  category: NotificationCategory;
  message: string;
  time: string;
  unread: boolean;
};

export type NotificationDetail = {
  id: string;
  title: string;
  category: NotificationCategory;
  received: string;
  message: string;
  relatedLabel: string;
  relatedHref: string;
};

export const notifications: NotificationItem[] = [
  {
    id: "n1",
    category: "Payroll",
    message: "Payroll submitted for approval",
    time: "10 min ago",
    unread: true,
  },
  {
    id: "n2",
    category: "Security",
    message: "Failed login attempts",
    time: "1 hr ago",
    unread: true,
  },
  {
    id: "n3",
    category: "Leave",
    message: "Escalated leave request",
    time: "3 hr ago",
    unread: true,
  },
  {
    id: "n4",
    category: "Attendance",
    message: "Missing check-out",
    time: "Yesterday",
    unread: false,
  },
  {
    id: "n5",
    category: "HR activity",
    message: "New HR account created",
    time: "Yesterday",
    unread: false,
  },
  {
    id: "n6",
    category: "System",
    message: "Backup failure",
    time: "2 days ago",
    unread: false,
  },
];

export const notificationDetails: NotificationDetail[] = [
  {
    id: "n1",
    title: "Payroll submitted for approval",
    category: "Payroll",
    received: "10 min ago",
    message: "December 2026 payroll was submitted by [HR name].",
    relatedLabel: "Open payroll run",
    relatedHref: "/super-admin/payroll/approvals/december-2026",
  },
];

export function getNotificationDetail(id: string) {
  return notificationDetails.find((item) => item.id === id);
}

export const alertSettingCategories = [
  "HR activity",
  "Employee activity",
  "Attendance",
  "Leave",
  "Payroll",
  "Security",
  "System",
] as const;

export type AlertSettingCategory = (typeof alertSettingCategories)[number];

export const notificationSettingsNote =
  "Ordinary employee check-ins never notify the Super Admin.";
