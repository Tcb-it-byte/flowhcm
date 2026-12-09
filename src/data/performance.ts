export const employeePerformanceKpis = [
  { label: "On-time Rate", value: "[%]", hint: "this month" },
  { label: "Late Days", value: "[n]", hint: "this month" },
  { label: "Avg Late", value: "[min]", hint: "per late day" },
  { label: "Avg Idle / Day", value: "[min]", hint: "target [target]" },
  {
    label: "Deductions",
    value: "[applied] / [waived]",
    hint: "applied / waived",
  },
] as const;

export const punctualityClockIns = [
  {
    date: "Dec 9",
    scheduled: "09:00",
    clockIn: "08:55",
    variance: "5 min early",
    breakDuration: "30 min",
    checkOut: "17:10",
    netHours: "[hrs]",
    result: "On time" as const,
  },
  {
    date: "Dec 8",
    scheduled: "09:00",
    clockIn: "09:15",
    variance: "15 min late",
    breakDuration: "30 min",
    checkOut: "17:05",
    netHours: "[hrs]",
    result: "Late" as const,
  },
  {
    date: "Dec 7",
    scheduled: "09:00",
    clockIn: "09:00",
    variance: "0",
    breakDuration: "45 min",
    checkOut: "17:30",
    netHours: "[hrs]",
    result: "On time" as const,
  },
] as const;

export const idleTimeByDay = [
  { date: "Dec 9", label: "[idle] min", width: "72%" },
  { date: "Dec 8", label: "[idle] min", width: "58%" },
  { date: "Dec 7", label: "[idle] min", width: "64%" },
  { date: "Dec 6", label: "[idle] min", width: "40%" },
] as const;

export const employeeDeductions = [
  {
    date: "Dec 8",
    reason: "Late 15 min",
    amount: "[amount]",
    outcome: "Applied" as const,
    decidedBy: "System rule",
    waiverReason: null,
  },
  {
    date: "Dec 2",
    reason: "Late 8 min",
    amount: "[amount]",
    outcome: "Waived" as const,
    decidedBy: "[HR / Super Admin]",
    waiverReason: "[reason required]",
  },
] as const;

export const teamPunctualityKpis = [
  { label: "Team On-time Rate", value: "[%]", hint: "this month" },
  { label: "Avg Idle / Day", value: "[min]", hint: "all callers" },
  { label: "Late Arrivals", value: "[n]", hint: "this month" },
  { label: "Deductions Applied", value: "[n]", hint: "this month" },
  { label: "Deductions Waived", value: "[n]", hint: "this month" },
] as const;

export const callerPerformance = [
  {
    employee: "James Wilson",
    employeeId: "EMP-0001",
    role: "Caller",
    onTime: "[%]",
    lateDays: "[n]",
    avgIdle: "[min]",
    applied: "[n]",
    waived: "[n]",
  },
  {
    employee: "Sarah Khan",
    employeeId: "EMP-0002",
    role: "Caller",
    onTime: "[%]",
    lateDays: "[n]",
    avgIdle: "[min]",
    applied: "[n]",
    waived: "[n]",
  },
  {
    employee: "Ahmed Ali",
    employeeId: "EMP-0004",
    role: "Caller",
    onTime: "[%]",
    lateDays: "[n]",
    avgIdle: "[min]",
    applied: "[n]",
    waived: "[n]",
  },
] as const;

export const punctualityRulesNote =
  "Grace period · Late deduction rule · Who can waive · Idle-time target · Idle-time source";
