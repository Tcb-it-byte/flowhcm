export type EmployeeLeaveStatus = "Pending" | "Approved" | "Rejected";

export type EmployeeLeaveHistoryRow = {
  id: string;
  type: string;
  dates: string;
  days: number;
  status: EmployeeLeaveStatus;
};

export const employeeLeaveBalances = [
  { label: "Annual leave", value: "14 days" },
  { label: "Sick leave", value: "8 days" },
  { label: "Personal leave", value: "3 days" },
  { label: "Pending applications", value: "1" },
] as const;

export const employeeLeaveFormDefaults = {
  leaveType: "Annual leave",
  startDate: "22 Dec 2026",
  endDate: "24 Dec 2026",
  duration: "Full day",
  reason: "Family travel",
} as const;

export const employeeLeaveHistory: EmployeeLeaveHistoryRow[] = [
  {
    id: "LV-031",
    type: "Annual",
    dates: "22–24 Dec",
    days: 3,
    status: "Pending",
  },
  {
    id: "LV-027",
    type: "Sick",
    dates: "3 Nov",
    days: 1,
    status: "Approved",
  },
  {
    id: "LV-019",
    type: "Personal",
    dates: "9 Sep",
    days: 1,
    status: "Rejected",
  },
];

export const employeeLeaveStatusStyles: Record<EmployeeLeaveStatus, string> = {
  Pending: "bg-[#f3ecd0] text-[#7a6b1a]",
  Approved: "bg-[#e8f5e9] text-[#2e7d32]",
  Rejected: "bg-[#ececec] text-[#616161]",
};
