export type PublishedPayslip = {
  period: string;
  periodKey: string;
  gross: string;
  deductions: string;
  net: string;
  paymentDate: string;
  status: "Paid";
};

export const publishedPayslips: PublishedPayslip[] = [
  {
    period: "Nov 2026",
    periodKey: "2026-11",
    gross: "$4,020",
    deductions: "$360",
    net: "$3,660",
    paymentDate: "30 Nov 2026",
    status: "Paid",
  },
  {
    period: "Oct 2026",
    periodKey: "2026-10",
    gross: "$3,980",
    deductions: "$340",
    net: "$3,640",
    paymentDate: "31 Oct 2026",
    status: "Paid",
  },
  {
    period: "Sep 2026",
    periodKey: "2026-09",
    gross: "$3,900",
    deductions: "$320",
    net: "$3,580",
    paymentDate: "30 Sep 2026",
    status: "Paid",
  },
  {
    period: "Aug 2026",
    periodKey: "2026-08",
    gross: "$3,900",
    deductions: "$320",
    net: "$3,580",
    paymentDate: "31 Aug 2026",
    status: "Paid",
  },
];

export const payslipDetail = {
  title: "Payslip • Nov 2026",
  period: "Nov 2026",
  employeeName: "Sarah Khan",
  employeeId: "EMP-0142",
  department: "Operations",
  designation: "Site Coordinator",
  earnings: [
    { label: "Basic salary", value: "$3,500" },
    { label: "Allowances", value: "$400" },
    { label: "Overtime", value: "$120" },
    { label: "Other earnings", value: "$0" },
  ],
  grossSalary: "$4,020",
  deductions: [
    { label: "Tax", value: "$320" },
    { label: "Late arrival (applied)", value: "$40" },
    { label: "Waived deduction", value: "$0" },
    { label: "Adjustments", value: "$0" },
  ],
  totalDeductions: "$360",
  netSalary: "$3,660",
  netHint: "Pay period Nov 2026 · Paid 30 Nov",
  paymentDate: "30 Nov 2026",
  paymentStatus: "Paid",
  paymentNote: "Corrected payslips keep earlier versions on record.",
} as const;

export type PayrollQueryStatus = "Open" | "Resolved";

export type PayrollQuery = {
  id: string;
  category: string;
  payslip: string;
  status: PayrollQueryStatus;
  updated: string;
};

export const payrollQueries: PayrollQuery[] = [
  {
    id: "PQ-006",
    category: "Incorrect deduction",
    payslip: "Nov 2026",
    status: "Open",
    updated: "09 Dec",
  },
  {
    id: "PQ-003",
    category: "Overtime calculation",
    payslip: "Oct 2026",
    status: "Resolved",
    updated: "02 Nov",
  },
];

export const payrollQueryStatusStyles: Record<PayrollQueryStatus, string> = {
  Open: "bg-[#f3ecd0] text-[#7a6b1a]",
  Resolved: "bg-[#e8f5e9] text-[#2e7d32]",
};

export const payrollQueryFormDefaults = {
  category: "Incorrect deduction",
  relatedPayslip: "Nov 2026",
  description: "Late deduction looks higher than expected.",
} as const;

export const payrollQueryCategoriesHint =
  "Categories: incorrect salary, missing payment, incorrect deduction, missing allowance, overtime calculation, payslip issue, other.";
