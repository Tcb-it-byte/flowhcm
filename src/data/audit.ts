export type AuditActivity = {
  id: string;
  date: string;
  user: string;
  activity: string;
  module: string;
};

export const auditActivities: AuditActivity[] = [
  {
    id: "1",
    date: "Dec 09",
    user: "Super Admin",
    activity: "Created HR account",
    module: "HR",
  },
  {
    id: "2",
    date: "Dec 09",
    user: "HR",
    activity: "Added employee",
    module: "Employees",
  },
  {
    id: "3",
    date: "Dec 09",
    user: "HR",
    activity: "Corrected attendance",
    module: "Attendance",
  },
  {
    id: "4",
    date: "Dec 09",
    user: "Super Admin",
    activity: "Approved payroll",
    module: "Payroll",
  },
];

/** Event details panel content from the mockup (literal placeholders kept). */
export const auditEventDetails = {
  eventId: "[ID]",
  userRole: "Super Admin",
  module: "Payroll",
  affectedRecord: "[record]",
  ipAddress: "[IP]",
  beforeAfter: "[values]",
  reason: "[if required]",
  result: "Success",
} as const;

export const auditFilterFields = [
  "User",
  "Module",
  "Action",
  "Date Range",
  "Employee ID",
  "Status",
] as const;
