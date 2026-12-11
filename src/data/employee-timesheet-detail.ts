export const timesheetRecordDetail = {
  title: "Timesheet · Wed 02 Dec 2026",
  dateKey: "2026-12-02",
  metrics: [
    { label: "Start", value: "09:10" },
    { label: "End", value: "18:00" },
    { label: "Breaks", value: "45 min" },
    { label: "Net hours", value: "8h 05m" },
    { label: "Overtime", value: "0h" },
  ],
  calculation: {
    formula: "End − Start − deductible breaks",
    result: "18:00 − 09:10 − 45 min = 8h 05m",
    note: "Idle time is not deducted",
  },
  status: {
    recordStatus: "Pending",
    correction: "CR-014 pending",
    payroll: "Only once approved",
  },
  events: [
    { time: "09:10", event: "Day started", source: "GHL" },
    { time: "11:00", event: "Break started", source: "GHL" },
    { time: "11:45", event: "Break ended", source: "GHL" },
    { time: "18:00", event: "Day ended", source: "GHL" },
  ],
} as const;
