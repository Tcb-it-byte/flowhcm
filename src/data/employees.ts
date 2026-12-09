export type EmployeeStatus = "Active" | "Inactive" | "On Leave";

export type EmployeeRecord = {
  id: string;
  name: string;
  email: string;
  department: string;
  designation: string;
  jobTitle: string;
  type: string;
  status: EmployeeStatus;
  assignedHr: string | null;
};

export const employeeRecords: EmployeeRecord[] = [
  {
    id: "EMP-0001",
    name: "James Wilson",
    email: "james.wilson@example.com",
    department: "Operations",
    designation: "Project Manager",
    jobTitle: "Project Manager",
    type: "Full-time",
    status: "Active",
    assignedHr: "Sarah Khan",
  },
  {
    id: "EMP-0002",
    name: "Sarah Khan",
    email: "sarah.khan@example.com",
    department: "Human Resources",
    designation: "HR Manager",
    jobTitle: "HR Manager",
    type: "Full-time",
    status: "Active",
    assignedHr: null,
  },
  {
    id: "EMP-0003",
    name: "Michael Brown",
    email: "michael.brown@example.com",
    department: "Finance",
    designation: "Accountant",
    jobTitle: "Accountant",
    type: "Full-time",
    status: "Active",
    assignedHr: "Sarah Khan",
  },
  {
    id: "EMP-0004",
    name: "Ahmed Ali",
    email: "ahmed.ali@example.com",
    department: "Administration",
    designation: "Administrator",
    jobTitle: "Office Administrator",
    type: "Full-time",
    status: "On Leave",
    assignedHr: "Ahmed Ali",
  },
  {
    id: "EMP-0005",
    name: "Fatima Noor",
    email: "fatima.noor@example.com",
    department: "Sales & Marketing",
    designation: "Sales Executive",
    jobTitle: "Sales Executive",
    type: "Full-time",
    status: "Active",
    assignedHr: "Sarah Khan",
  },
  {
    id: "EMP-0006",
    name: "Omar Sheikh",
    email: "omar.sheikh@example.com",
    department: "Construction / Field",
    designation: "Site Supervisor",
    jobTitle: "Site Supervisor",
    type: "Full-time",
    status: "Active",
    assignedHr: "Ahmed Ali",
  },
  {
    id: "EMP-0007",
    name: "Emily Chen",
    email: "emily.chen@example.com",
    department: "Support",
    designation: "Support Specialist",
    jobTitle: "Support Specialist",
    type: "Full-time",
    status: "Inactive",
    assignedHr: "Sarah Khan",
  },
  {
    id: "EMP-0008",
    name: "Bilal Hassan",
    email: "bilal.hassan@example.com",
    department: "Operations",
    designation: "Coordinator",
    jobTitle: "Operations Coordinator",
    type: "Full-time",
    status: "Active",
    assignedHr: "Ahmed Ali",
  },
];

/** Illustrative org-wide totals from the Figma (sample table is partial). */
export const employeeDirectoryStats = {
  total: 48,
  active: 45,
  inactive: 3,
} as const;

export const employeeDepartments = [
  "Operations",
  "Human Resources",
  "Finance",
  "Administration",
  "Sales & Marketing",
  "Construction / Field",
  "Support",
] as const;

export const employeeDesignations = [
  "Project Manager",
  "HR Manager",
  "Accountant",
  "Administrator",
  "Sales Executive",
  "Site Supervisor",
  "Support Specialist",
  "Coordinator",
] as const;
