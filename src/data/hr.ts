export type HrStatus = "Active" | "Inactive";

export type HrRecord = {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  department: string;
  designation: string;
  joined: string;
  joinedLabel: string;
  status: HrStatus;
  lastLogin: string;
  employmentStatus: string;
};

export const hrRecords: HrRecord[] = [
  {
    id: "HR-001",
    firstName: "Sarah",
    lastName: "Khan",
    email: "sarah.khan@example.com",
    phone: "+92 300 1234567",
    department: "Human Resources",
    designation: "HR Manager",
    joined: "2025-01-12",
    joinedLabel: "Jan 12, 2025",
    status: "Active",
    lastLogin: "Today, 08:42",
    employmentStatus: "Full-time",
  },
  {
    id: "HR-002",
    firstName: "Ahmed",
    lastName: "Ali",
    email: "ahmed.ali@example.com",
    phone: "+92 301 2345678",
    department: "HR Operations",
    designation: "HR Executive",
    joined: "2025-03-03",
    joinedLabel: "Mar 03, 2025",
    status: "Active",
    lastLogin: "Yesterday",
    employmentStatus: "Full-time",
  },
  {
    id: "HR-003",
    firstName: "John",
    lastName: "Smith",
    email: "john.smith@example.com",
    phone: "+92 302 3456789",
    department: "Human Resources",
    designation: "HR Coordinator",
    joined: "2025-06-18",
    joinedLabel: "Jun 18, 2025",
    status: "Inactive",
    lastLogin: "Oct 02, 2026",
    employmentStatus: "Full-time",
  },
];

export function getHrById(id: string) {
  return hrRecords.find((hr) => hr.id.toLowerCase() === id.toLowerCase());
}

export const hrPermissions = [
  { id: "manage-employees", label: "Manage employees", defaultChecked: true },
  { id: "manage-salary-structures", label: "Manage salary structures", defaultChecked: false },
  { id: "manage-attendance", label: "Manage attendance", defaultChecked: true },
  { id: "generate-payroll", label: "Generate payroll", defaultChecked: false },
  { id: "approve-leave", label: "Approve leave", defaultChecked: true },
  { id: "edit-attendance", label: "Edit attendance", defaultChecked: true },
  { id: "view-payroll-reports", label: "View payroll reports", defaultChecked: true },
  { id: "manage-employee-documents", label: "Manage employee documents", defaultChecked: true },
] as const;
