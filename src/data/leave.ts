export type LeaveRequestStatus = "Pending" | "Approved" | "Rejected";

export type LeaveRequest = {
  employee: string;
  type: string;
  dates: string;
  status: LeaveRequestStatus;
  /** Calendar day numbers in December 2026 covered by this request. */
  calendarDays: number[];
  department: string;
};

export const leaveStats = {
  totalRequests: 14,
  pending: 5,
  approved: 7,
  rejected: 2,
  onLeaveNow: 4,
} as const;

export const leaveDepartments = [
  "Operations",
  "Human Resources",
  "Administration",
] as const;

export const leaveRequests: LeaveRequest[] = [
  {
    employee: "James Wilson",
    type: "Annual",
    dates: "Dec 12–14",
    status: "Pending",
    calendarDays: [12, 13, 14],
    department: "Operations",
  },
  {
    employee: "Sarah Khan",
    type: "Sick",
    dates: "Dec 09",
    status: "Approved",
    calendarDays: [9],
    department: "Human Resources",
  },
  {
    employee: "Ahmed Ali",
    type: "Unpaid",
    dates: "Dec 15–16",
    status: "Rejected",
    calendarDays: [15, 16],
    department: "Administration",
  },
];

export const leaveTypes = [
  "Annual",
  "Sick",
  "Personal",
  "Unpaid",
  "Emergency",
] as const;

export const leaveTypeLabels = [
  "Annual leave",
  "Sick leave",
  "Personal leave",
  "Unpaid leave",
  "Emergency leave",
] as const;

export const leaveBalances = [
  {
    employee: "James Wilson",
    department: "Operations",
    annual: "[n]",
    sick: "[n]",
    personal: "[n]",
    unpaid: "[n]",
    emergency: "[n]",
  },
  {
    employee: "Sarah Khan",
    department: "Human Resources",
    annual: "[n]",
    sick: "[n]",
    personal: "[n]",
    unpaid: "[n]",
    emergency: "[n]",
  },
] as const;

export const leaveBalanceNote = "Balance changes are transaction-based.";

export const leaveOnLeave = [
  { employee: "Sarah Khan", dates: "Dec 09" },
  { employee: "James Wilson", dates: "Dec 12-14 (pending)" },
] as const;

export const leaveDetailBalance = "[n] days";

export const leaveApprovalHistory = [
  { date: "[date]", actor: "HR", event: "Submitted for review" },
] as const;

export const leaveOverrideNote =
  "HR approves routine requests. Super Admin can override, and long or high-priority requests can require Super Admin approval.";

export const leavePolicyForm = {
  allowance: "[days]",
  accrual: "Select",
  carryForward: "[rule]",
  maxConsecutive: "[days]",
  notice: "[days]",
  eligibility: "[months]",
  paid: "Paid",
  approvalRouting: "HR; Super Admin above [days]",
} as const;

/** December 2026 — Dec 1 is a Tuesday. */
export const leaveCalendarMonth = {
  label: "December 2026",
  year: 2026,
  monthIndex: 11,
  /** 0 = Sunday … 6 = Saturday for Dec 1. */
  firstWeekday: 2,
  daysInMonth: 31,
} as const;
