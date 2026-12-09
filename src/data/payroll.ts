export type PayrollRunStatus = "Pending" | "Paid";

export type PaymentStatus =
  | "Pending"
  | "Processing"
  | "Paid"
  | "Failed"
  | "Partially paid";

export type PayrollRun = {
  period: string;
  periodSlug: string;
  employees: number;
  netAmount: string;
  status: PayrollRunStatus;
};

export type PaymentRecord = {
  employee: string;
  period: string;
  payable: string;
  paid: string;
  method: string | null;
  reference: string | null;
  status: PaymentStatus;
};

export type PayrollBreakdownRow = {
  employee: string;
  gross: string;
  deductions: string;
  net: string;
};

export const payrollOverviewStats = {
  period: "Dec 2026",
  employees: 42,
  netPayroll: "$125,000",
  pendingApproval: 1,
} as const;

export const payrollOverviewRestriction =
  "Restricted: salary data needs the separate salary permission.";

export const payrollReviewHref =
  "/super-admin/payroll/approvals/december-2026";

export const payrollOverviewCards = [
  { label: "Period", value: "Dec 2026" },
  { label: "Employees", value: 42 },
  { label: "Gross", value: "[GROSS]" },
  { label: "Allowances", value: "[amount]" },
  { label: "Deductions", value: "[DEDUCTIONS]" },
  { label: "Net", value: "$125,000" },
  { label: "Pending Approval", value: 1 },
  { label: "Paid / Unpaid", value: "[n] / [n]" },
] as const;

export const netPayrollTrend = [
  { month: "Oct", amount: 112000 },
  { month: "Nov", amount: 118000 },
  { month: "Dec", amount: 125000 },
] as const;

export const payrollRuns: PayrollRun[] = [
  {
    period: "December 2026",
    periodSlug: "december-2026",
    employees: 42,
    netAmount: "$125,000",
    status: "Pending",
  },
  {
    period: "November 2026",
    periodSlug: "november-2026",
    employees: 40,
    netAmount: "$118,000",
    status: "Paid",
  },
  {
    period: "October 2026",
    periodSlug: "october-2026",
    employees: 39,
    netAmount: "$112,000",
    status: "Paid",
  },
];

export const paymentStatusLegend: PaymentStatus[] = [
  "Pending",
  "Processing",
  "Paid",
  "Failed",
  "Partially paid",
];

export const paymentRecords: PaymentRecord[] = [
  {
    employee: "James Wilson",
    period: "Nov 2026",
    payable: "$4,500",
    paid: "$4,500",
    method: null,
    reference: null,
    status: "Paid",
  },
  {
    employee: "Sarah Khan",
    period: "Nov 2026",
    payable: "$3,700",
    paid: "$3,700",
    method: null,
    reference: null,
    status: "Paid",
  },
];

export const decemberApproval = {
  title: "Payroll Approval — December 2026",
  employees: 42,
  gross: "[GROSS]",
  deductions: "[DEDUCTIONS]",
  netPayroll: "$125,000",
  preparedBy: "[HR name]",
  submitted: "[date]",
  breakdown: [
    {
      employee: "James Wilson",
      gross: "$5,000",
      deductions: "$500",
      net: "$4,500",
    },
    {
      employee: "Sarah Khan",
      gross: "$4,000",
      deductions: "$300",
      net: "$3,700",
    },
    {
      employee: "Ahmed Ali",
      gross: "$3,500",
      deductions: "$250",
      net: "$3,250",
    },
  ] satisfies PayrollBreakdownRow[],
} as const;

export function getPayrollRunBySlug(slug: string) {
  return payrollRuns.find((run) => run.periodSlug === slug);
}
