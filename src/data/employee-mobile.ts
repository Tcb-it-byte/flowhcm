export type MobileTab = "home" | "attendance" | "leave" | "payslips" | "more";

export const mobileTabs: {
  id: MobileTab;
  href: string;
  label: string;
}[] = [
  { id: "home", href: "/employee/mobile", label: "Home" },
  { id: "attendance", href: "/employee/mobile/attendance", label: "Attendance" },
  { id: "leave", href: "/employee/mobile/leave", label: "Leave" },
  { id: "payslips", href: "/employee/mobile/payslips", label: "Payslips" },
  { id: "more", href: "/employee/mobile/more", label: "More" },
];

export const mobileHome = {
  greeting: "Good Morning, Sarah",
  today: {
    status: "Working",
    detail: "Net 4h 41m · Breaks 15 min",
    action: "Start Break",
  },
  leaveBalance: "14 days",
  payslipPeriod: "Nov",
  announcement: {
    title: "Winter safety briefing",
    badge: "New",
  },
} as const;

export const mobileAttendance = {
  status: "Working",
  detail: "Manual attendance · Started 09:02",
  timeline: [
    { time: "09:02", label: "Day started" },
    { time: "11:00", label: "Break started" },
    { time: "11:15", label: "Break ended" },
  ],
} as const;

export const mobileLeaveBalances = [
  { label: "Annual", value: "14 days" },
  { label: "Sick", value: "8 days" },
  { label: "Personal", value: "3 days" },
] as const;

export const mobileLeaveHistory = [
  {
    id: "LV-031",
    dates: "22–24 Dec",
    status: "Pending" as const,
  },
  {
    id: "LV-027",
    dates: "03 Nov",
    status: "Approved" as const,
  },
];

export const mobilePayslips = [
  {
    period: "Nov 2026",
    net: "$3,660",
    status: "Paid",
    showDownload: true,
  },
  {
    period: "Oct 2026",
    net: "$3,640",
    status: "Paid",
    showDownload: false,
  },
] as const;

export const mobileMoreLinks = [
  { href: "/employee/dashboard", label: "Dashboard", icon: "dashboard" },
  { href: "/employee/attendance", label: "My Attendance & Time", icon: "attendance" },
  { href: "/employee/timesheets", label: "My Timesheets", icon: "timesheets" },
  { href: "/employee/leave", label: "My Leave", icon: "leave" },
  { href: "/employee/payroll", label: "My Payroll", icon: "payroll" },
  { href: "/employee/documents", label: "My Documents", icon: "documents" },
  { href: "/employee/profile", label: "My Profile", icon: "profile" },
  { href: "/employee/announcements", label: "Announcements", icon: "announcements" },
  { href: "/employee/mobile/notifications", label: "Notifications", icon: "notifications" },
  { href: "/employee/support", label: "Help & Support", icon: "support" },
  { href: "/employee/account", label: "Account & Security", icon: "account" },
] as const;

export const mobileNotifications = [
  { id: "mn1", title: "New payslip", meta: "New", isBadge: true },
  { id: "mn2", title: "LV-027 approved", meta: "2 h", isBadge: false },
  { id: "mn3", title: "Correction received", meta: "1 d", isBadge: false },
  { id: "mn4", title: "Security: new login", meta: "3 d", isBadge: false },
] as const;

export const mobileLeaveStatusStyles = {
  Pending: "bg-[#f3ecd0] text-[#7a6b1a]",
  Approved: "bg-[#e8f5e9] text-[#2e7d32]",
} as const;
