export type HrAccountRequestStatus = "Pending" | "Approved" | "Rejected";

export type HrAccountRequest = {
  id: string;
  name: string;
  email: string;
  requestedBy: string;
  department: string;
  designation: string;
  role: string;
  requestedOn: string;
  status: HrAccountRequestStatus;
};

export const hrAccountRequestStats = {
  pending: 2,
  approvedThisMonth: "[n]",
  rejectedThisMonth: "[n]",
} as const;

export const hrAccountRequests: HrAccountRequest[] = [
  {
    id: "req-001",
    name: "[name]",
    email: "[email]",
    requestedBy: "[user]",
    department: "Human Resources",
    designation: "[designation]",
    role: "HR",
    requestedOn: "[date]",
    status: "Pending",
  },
  {
    id: "req-002",
    name: "[name]",
    email: "[email]",
    requestedBy: "[user]",
    department: "HR Operations",
    designation: "[designation]",
    role: "HR",
    requestedOn: "[date]",
    status: "Pending",
  },
];

export const hrAccountRequestsFooterNote =
  "Sample data. Approving creates the HR record and login together.";
