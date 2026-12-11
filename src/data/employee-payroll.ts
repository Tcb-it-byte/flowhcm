export type PayslipStatus = "Paid";

export type RecentPayslip = {
  period: string;
  periodKey: string;
  gross: string;
  deductions: string;
  net: string;
  status: PayslipStatus;
};

export const employeePayrollSummary = {
  latestNet: "$3,660",
  latestHint: "Nov 2026 · illustrative",
  currentPayPeriod: "Dec 2026",
  paymentStatus: "Paid",
  paymentBadge: "Released",
  lastPaymentDate: "30 Nov",
  nextPayday: "31 Dec",
  latestPayslip: "Nov 2026",
  availablePayslips: "11",
} as const;

export const recentPayslips: RecentPayslip[] = [
  {
    period: "Nov 2026",
    periodKey: "2026-11",
    gross: "$4,020",
    deductions: "$360",
    net: "$3,660",
    status: "Paid",
  },
  {
    period: "Oct 2026",
    periodKey: "2026-10",
    gross: "$3,980",
    deductions: "$340",
    net: "$3,640",
    status: "Paid",
  },
  {
    period: "Sep 2026",
    periodKey: "2026-09",
    gross: "$3,900",
    deductions: "$320",
    net: "$3,580",
    status: "Paid",
  },
];
