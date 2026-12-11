export type AnnouncementPriority = "High" | "Normal";
export type AnnouncementReadStatus = "Unread" | "Read";

export type EmployeeAnnouncementRow = {
  id: string;
  title: string;
  description: string;
  category: string;
  priority: AnnouncementPriority;
  dates: string;
  status: AnnouncementReadStatus;
};

export const employeeAnnouncementFilters = {
  category: "All",
  priority: "All",
  status: "All",
} as const;

export const employeeAnnouncementRows: EmployeeAnnouncementRow[] = [
  {
    id: "a1",
    title: "Winter site safety briefing",
    description: "Mandatory briefing for all site and office staff.",
    category: "Safety",
    priority: "High",
    dates: "09 Dec · exp 31 Dec",
    status: "Unread",
  },
  {
    id: "a2",
    title: "Holiday payroll schedule",
    description: "Payday moves forward for the holiday week.",
    category: "Payroll",
    priority: "Normal",
    dates: "07 Dec · exp 31 Dec",
    status: "Unread",
  },
  {
    id: "a3",
    title: "Office hours during Eid",
    description: "Adjusted office hours for Eid holidays.",
    category: "General",
    priority: "Normal",
    dates: "01 Dec · exp 15 Dec",
    status: "Read",
  },
  {
    id: "a4",
    title: "Updated leave policy",
    description: "Annual leave carry-forward rules updated.",
    category: "Policy",
    priority: "High",
    dates: "20 Nov · exp 20 Dec",
    status: "Read",
  },
];

export const announcementPriorityStyles: Record<AnnouncementPriority, string> = {
  High: "bg-[#f3ecd0] text-[#7a6b1a]",
  Normal: "bg-[#ececec] text-[#616161]",
};

export const announcementReadStyles: Record<AnnouncementReadStatus, string> = {
  Unread: "bg-[#f3ecd0] text-[#7a6b1a]",
  Read: "bg-[#e8f5e9] text-[#2e7d32]",
};

export const announcementsFooter =
  "Only announcements targeted to you are shown. Expired ones move to the archive.";
