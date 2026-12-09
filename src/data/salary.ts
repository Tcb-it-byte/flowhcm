export const salaryRestrictionNote =
  "Restricted: salary data needs the separate salary permission, even for users who can open the employee directory.";

export const salaryEmployees = [
  "James Wilson",
  "Sarah Khan",
  "Ahmed Ali",
] as const;

export const compensationHistory = [
  {
    effectiveDate: "[date]",
    basicSalary: "[amount]",
    changedBy: "[user]",
    reason: "[reason]",
  },
  {
    effectiveDate: "[date]",
    basicSalary: "[amount]",
    changedBy: "[user]",
    reason: "[reason]",
  },
] as const;

export const generatedPayslips = [
  {
    employee: "James Wilson",
    period: "Nov 2026",
    netPay: "$4,500",
    generated: "[date]",
    status: "Generated" as const,
  },
  {
    employee: "Sarah Khan",
    period: "Nov 2026",
    netPay: "$3,700",
    generated: "[date]",
    status: "Generated" as const,
  },
  {
    employee: "Ahmed Ali",
    period: "Nov 2026",
    netPay: "$3,250",
    generated: "[date]",
    status: "Generated" as const,
  },
];

export const payslipGenerationHistory = [
  {
    run: "November 2026",
    generatedBy: "[user]",
    date: "[date]",
    payslips: 40,
  },
  {
    run: "October 2026",
    generatedBy: "[user]",
    date: "[date]",
    payslips: 39,
  },
] as const;
