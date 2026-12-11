export type SupportTicketStatus =
  | "In progress"
  | "Waiting for me"
  | "Resolved"
  | "Closed";

export type SupportTicket = {
  id: string;
  subject: string;
  category: string;
  status: SupportTicketStatus;
  lastUpdate: string;
};

export const supportTickets: SupportTicket[] = [
  {
    id: "ST-012",
    subject: "Break time not recorded",
    category: "Break-time issue",
    status: "In progress",
    lastUpdate: "07 Dec",
  },
  {
    id: "ST-009",
    subject: "Payslip PDF not opening",
    category: "Payroll issue",
    status: "Waiting for me",
    lastUpdate: "01 Dec",
  },
  {
    id: "ST-004",
    subject: "Update emergency contact",
    category: "Profile issue",
    status: "Resolved",
    lastUpdate: "12 Nov",
  },
  {
    id: "ST-001",
    subject: "Login problem",
    category: "Account / login",
    status: "Closed",
    lastUpdate: "02 Oct",
  },
];

export const supportTicketStatusStyles: Record<SupportTicketStatus, string> = {
  "In progress": "bg-[#f3ecd0] text-[#7a6b1a]",
  "Waiting for me": "bg-[#efe6b8] text-[#6f5f12]",
  Resolved: "bg-[#e8f5e9] text-[#2e7d32]",
  Closed: "bg-[#ececec] text-[#616161]",
};

export const supportStatusFlow =
  "Open → In progress → Waiting for employee → Resolved → Closed";

export const supportCategories = [
  "Attendance",
  "GHL synchronization",
  "Break time",
  "Timesheet",
  "Leave",
  "Payroll",
  "Profile",
  "Document",
  "Account / login",
  "General HR query",
] as const;

export const newSupportRequestDefaults = {
  category: "Break-time issue",
  relatedRecord: "Attendance - 08 Dec",
  subject: "Break time not recorded",
  description: "My 1:30 PM break did not show on the timeline.",
} as const;
