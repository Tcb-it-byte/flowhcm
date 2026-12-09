export const reportCategories = [
  {
    id: "workforce",
    label: "Workforce",
    description: "Headcount, joiners, separations",
    option: "Workforce Reports",
  },
  {
    id: "attendance",
    label: "Attendance",
    description: "Late arrivals, hours, overtime",
    option: "Attendance Reports",
  },
  {
    id: "leave",
    label: "Leave",
    description: "Utilization, balances",
    option: "Leave Reports",
  },
  {
    id: "payroll",
    label: "Payroll",
    description: "Summary, department-wise",
    option: "Payroll Reports",
  },
  {
    id: "hr-activity",
    label: "HR activity",
    description: "Corrections, approvals",
    option: "HR Activity Reports",
  },
] as const;

export const reportDepartments = ["All departments"] as const;

export const reportBuilderDefaults = {
  category: "Attendance Reports",
  department: "All departments",
  from: "Dec 1, 2026",
  to: "Dec 31, 2026",
  formats: {
    pdf: true,
    excel: false,
    csv: false,
  },
} as const;
