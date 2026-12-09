export type AttendanceStatus = "Present" | "Working" | "Absent" | "Late";

export type AttendanceRecord = {
  employee: string;
  checkIn: string | null;
  breakDuration: string | null;
  checkOut: string | null;
  status: AttendanceStatus;
  department: string;
};

export type AttendanceExceptionStatus = "Open" | "Resolved" | "Pending";

export type AttendanceExceptionRow = {
  type: string;
  employee: string;
  date: string;
  status: AttendanceExceptionStatus;
  action: string;
};

export const attendanceStats = {
  scheduled: 44,
  present: 38,
  absent: 6,
  onLeave: 4,
  lateArrivals: 5,
  earlyDepartures: 2,
  missingCheckOuts: 1,
  currentlyWorking: 24,
} as const;

export const attendanceStatItems = [
  { label: "Scheduled", value: attendanceStats.scheduled },
  { label: "Present", value: attendanceStats.present },
  { label: "Absent", value: attendanceStats.absent },
  { label: "On Leave", value: attendanceStats.onLeave },
  { label: "Late Arrivals", value: attendanceStats.lateArrivals },
  { label: "Early Departures", value: attendanceStats.earlyDepartures },
  { label: "Missing Check-outs", value: attendanceStats.missingCheckOuts },
  { label: "Currently Working", value: attendanceStats.currentlyWorking },
] as const;

export const attendanceRecords: AttendanceRecord[] = [
  {
    employee: "James Wilson",
    checkIn: "08:55",
    breakDuration: "30 min",
    checkOut: "17:10",
    status: "Present",
    department: "Operations",
  },
  {
    employee: "Sarah Khan",
    checkIn: "09:15",
    breakDuration: "45 min",
    checkOut: null,
    status: "Working",
    department: "Human Resources",
  },
  {
    employee: "Ahmed Ali",
    checkIn: null,
    breakDuration: null,
    checkOut: null,
    status: "Absent",
    department: "Administration",
  },
];

export const attendanceExceptions: AttendanceExceptionRow[] = [
  {
    type: "Missing check-out",
    employee: "Sarah Khan",
    date: "Dec 09",
    status: "Open",
    action: "Review · Override",
  },
  {
    type: "Late arrival",
    employee: "James Wilson",
    date: "Dec 08",
    status: "Open",
    action: "Review",
  },
  {
    type: "GPS unavailable",
    employee: "Ahmed Ali",
    date: "Dec 07",
    status: "Resolved",
    action: "View",
  },
  {
    type: "HR correction request",
    employee: "[employee]",
    date: "[date]",
    status: "Pending",
    action: "Review",
  },
];

export const attendanceExceptionTypes = [
  "Missing check-in",
  "Missing check-out",
  "Break not ended",
  "Duplicate attempts",
  "GPS unavailable",
  "HR correction requests",
] as const;

export const attendanceMonthLabel = "December 2026";

export const attendanceMonthlyRows = [
  {
    employee: "James Wilson",
    department: "Operations",
    present: "[n]",
    absent: "[n]",
    leave: "[n]",
    late: "[n]",
    avgNetHours: "[hrs]",
  },
  {
    employee: "Sarah Khan",
    department: "Human Resources",
    present: "[n]",
    absent: "[n]",
    leave: "[n]",
    late: "[n]",
    avgNetHours: "[hrs]",
  },
  {
    employee: "Ahmed Ali",
    department: "Administration",
    present: "[n]",
    absent: "[n]",
    leave: "[n]",
    late: "[n]",
    avgNetHours: "[hrs]",
  },
] as const;

export const presentPerDay = [
  { day: "Mon", height: 112 },
  { day: "Tue", height: 112 },
  { day: "Wed", height: 112 },
  { day: "Thu", height: 112 },
  { day: "Fri", height: 112 },
] as const;

export const attendanceDetailDate = "Dec 09";
export const attendanceDetailFullDate = "Dec 09, 2026";

export const attendanceExceptionTypesNote =
  "Types: missing check-in or check-out, break not ended, duplicate attempts, GPS unavailable, late, early departure, HR corrections.";

export const attendanceDepartments = [
  "Operations",
  "Human Resources",
  "Administration",
] as const;

export const attendanceStatuses = [
  "Present",
  "Working",
  "Absent",
  "Late",
] as const;
