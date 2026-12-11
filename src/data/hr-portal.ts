export type HrMetric = {
  label: string;
  value: string;
  badge?: {
    label: string;
    tone: "success" | "warning" | "neutral";
  };
};

export type HrPendingTask = {
  label: string;
  count: number;
  href: string;
};

export type HrActivityItem = {
  text: string;
  time: string;
};

export type HrDirectoryStatus = "Active" | "Probation" | "Inactive" | "On Leave";

export type HrDirectoryEmployee = {
  id: string;
  name: string;
  initials: string;
  designation: string;
  department: string;
  joined: string;
  type: string;
  method: "GHL" | "Manual";
  status: HrDirectoryStatus;
};

export const hrPortalProfile = {
  fullName: "Fatima Ali",
  firstName: "Fatima",
  role: "HR Manager",
  initials: "FA",
  greeting: "Good Morning, Fatima",
  workspaceLine: "Saturday, December 12, 2026 • HR Operations Center",
} as const;

export const hrQuickActions = [
  { href: "/hr/employees/add", label: "Add Employee", primary: true },
  { href: "/hr/attendance", label: "Review Attendance", primary: false },
  { href: "/hr/leave", label: "Review Leave", primary: false },
  { href: "/hr/payroll", label: "Create Payroll", primary: false },
  { href: "/hr/documents", label: "Upload Document", primary: false },
  { href: "/hr/announcements", label: "Create Announcement", primary: false },
] as const;

export const hrMetrics: HrMetric[] = [
  {
    label: "Total employees",
    value: "48",
    badge: { label: "Active", tone: "success" },
  },
  { label: "New joiners", value: "3" },
  { label: "Present today", value: "38" },
  { label: "Absent today", value: "6" },
  { label: "On leave", value: "4" },
  {
    label: "Attendance issues",
    value: "3",
    badge: { label: "Needs review", tone: "warning" },
  },
  { label: "Pending leave", value: "5" },
  { label: "Payroll status", value: "Draft" },
];

export const hrAttendanceOverview = {
  presentRate: "79.2%",
  present: 38,
  absent: 6,
  leave: 4,
  details: [
    { label: "Late arrivals", value: 5 },
    { label: "On break", value: 3 },
    { label: "Incomplete check-outs", value: 2 },
    { label: "GHL sync issues", value: 1 },
    { label: "Temporary fallback", value: 1 },
  ],
  weekly: [
    { day: "Mon", pct: 82 },
    { day: "Tue", pct: 88 },
    { day: "Wed", pct: 76 },
    { day: "Thu", pct: 91 },
    { day: "Fri", pct: 79 },
  ],
  ghl: 34,
  manual: 14,
} as const;

export const hrPendingTasks: HrPendingTask[] = [
  { label: "Leave applications", count: 5, href: "/hr/leave" },
  { label: "Attendance issue reports", count: 3, href: "/hr/attendance" },
  { label: "Timesheet corrections", count: 2, href: "/hr/timesheets" },
  { label: "Missing employee documents", count: 4, href: "/hr/documents" },
  { label: "Onboarding tasks", count: 2, href: "/hr/recruitment" },
  { label: "Payroll preparation", count: 1, href: "/hr/payroll" },
  { label: "Employee support tickets", count: 6, href: "/hr/requests" },
  { label: "Resignation / clearance", count: 1, href: "/hr/separation" },
];

export const hrRecentActivity: HrActivityItem[] = [
  { text: "New employee added: Maria Lopez", time: "10 min ago" },
  { text: "Attendance correction approved: EMP-0098", time: "42 min ago" },
  { text: "Leave approved: LV-027", time: "1 h ago" },
  { text: "Document uploaded: National ID, EMP-0142", time: "2 h ago" },
  { text: "Employee profile updated: EMP-0121", time: "3 h ago" },
  { text: "Payroll draft changed: Dec 2026", time: "Yesterday" },
];

export const hrDirectoryFilters = {
  statuses: ["All", "Active", "Probation", "Inactive", "On Leave"],
  departments: [
    "All",
    "Operations",
    "Construction / Field",
    "Finance",
    "Human Resources",
    "Administration",
  ],
  designations: [
    "All",
    "Site Coordinator",
    "Project Engineer",
    "Operations Manager",
    "Accountant",
  ],
  employmentTypes: ["All", "Full time", "Part time", "Contract"],
  joiningDates: ["Any", "This month", "Last 90 days", "This year"],
  attendanceMethods: ["All", "GHL", "Manual"],
  managers: ["All", "Ahmed Ali", "Fatima Ali", "Sarah Khan"],
} as const;

export const hrDirectoryTotalCount = 48;

export const hrDirectoryEmployees: HrDirectoryEmployee[] = [
  {
    id: "EMP-0142",
    name: "Sarah Khan",
    initials: "SK",
    designation: "Site Coordinator",
    department: "Operations",
    joined: "03 Feb 2025",
    type: "Full time",
    method: "GHL",
    status: "Active",
  },
  {
    id: "EMP-0107",
    name: "John Smith",
    initials: "JS",
    designation: "Project Engineer",
    department: "Construction / Field",
    joined: "12 Aug 2023",
    type: "Full time",
    method: "GHL",
    status: "Active",
  },
  {
    id: "EMP-0121",
    name: "Ahmed Ali",
    initials: "AA",
    designation: "Operations Manager",
    department: "Operations",
    joined: "15 Jan 2024",
    type: "Full time",
    method: "Manual",
    status: "Active",
  },
  {
    id: "EMP-0156",
    name: "Maria Lopez",
    initials: "ML",
    designation: "Accountant",
    department: "Finance",
    joined: "01 Dec 2026",
    type: "Full time",
    method: "Manual",
    status: "Probation",
  },
];

export const hrAddEmployeeDefaults = {
  firstName: "Maria",
  lastName: "Lopez",
  dateOfBirth: "14 Jun 1997",
  phone: "+92 300 0000000",
  personalEmail: "maria@example.com",
  address: "Street, city",
  employeeId: "EMP-0156",
  joiningDate: "01 Dec 2026",
  department: "Finance",
  designation: "Accountant",
  reportingManager: "Ahmed Ali",
  employmentType: "Full time",
  employmentStatus: "Probation",
  probationEndDate: "01 Mar 2027",
  workLocation: "Head office",
  assignedShift: "09:00 – 18:00",
  attendanceMethod: "GHL integrated",
  ghlExternalId: "ghl-user-2291",
  integrationMapping: "Unmapped — will be checked",
  attendanceSchedule: "Mon–Fri 09:00 – 18:00",
  salaryStructure: "Standard",
  paymentFrequency: "Monthly",
  effectiveDate: "01 Dec 2026",
} as const;

export const hrAddEmployeeDocuments = [
  { label: "Offer letter", status: "Uploaded" as const },
  { label: "Employment contract", status: "Pending" as const },
  { label: "Identity documents", status: "Pending" as const },
  { label: "Educational certificates", status: "Pending" as const },
  { label: "Other required documents", status: "Optional" as const },
];

export const hrEmployeeDetail = {
  id: "EMP-0142",
  name: "Sarah Khan",
  initials: "SK",
  designation: "Site Coordinator",
  department: "Operations",
  status: "Active" as const,
  attendanceMethod: "GHL integrated",
  personal: {
    fullName: "Sarah Khan",
    dateOfBirth: "12 Mar 1996",
    gender: "Female",
    phone: "+92 300 0000000",
    personalEmail: "sarah@example.com",
    address: "House 12, Street 4, Islamabad",
  },
  emergencyContact: {
    name: "Ali Khan",
    relationship: "Brother",
    number: "+92 301 0000000",
  },
  employment: {
    employeeId: "EMP-0142",
    designation: "Site Coordinator",
    department: "Operations",
    reportingManager: "Ahmed Ali",
    joiningDate: "03 Feb 2025",
    employmentType: "Full time",
    employmentStatus: "Active",
    probationEndDate: "03 May 2025",
    assignedShift: "09:00 – 18:00",
    workLocation: "Head office",
  },
  employmentHistory: [
    {
      date: "03 Feb 2025",
      change: "Joined",
      from: "—",
      to: "Site Coordinator",
      by: "HR",
    },
    {
      date: "03 May 2025",
      change: "Status",
      from: "Probation",
      to: "Active",
      by: "HR",
    },
    {
      date: "01 Sep 2025",
      change: "Reporting manager",
      from: "Bilal Raza",
      to: "Ahmed Ali",
      by: "HR",
    },
  ],
  today: {
    status: "Working",
    started: "09:00 AM",
    tracking: "GHL Tracking Active",
    netTime: "4h 41m",
  },
  leaveBalance: [
    { label: "Annual", value: "14 days" },
    { label: "Sick", value: "8 days" },
    { label: "Pending", value: "1" },
  ],
  leaveBalances: [
    { label: "Annual", value: "14 days" },
    { label: "Sick", value: "8 days" },
    { label: "Personal", value: "3 days" },
    { label: "Emergency", value: "2 days" },
    { label: "Pending", value: "1" },
  ],
  leaveHistory: [
    {
      id: "LV-031",
      type: "Annual",
      dates: "22–24 Dec",
      days: "3",
      status: "Pending" as const,
      action: "Review" as const,
    },
    {
      id: "LV-027",
      type: "Sick",
      dates: "03 Nov",
      days: "1",
      status: "Approved" as const,
      action: "View" as const,
    },
    {
      id: "LV-019",
      type: "Personal",
      dates: "09 Sep",
      days: "1",
      status: "Rejected" as const,
      action: "View" as const,
    },
  ],
  attendanceTracking: {
    method: "GHL integrated",
    ghlExternalId: "ghl-user••91",
    mappingStatus: "Mapped" as const,
    schedule: "Mon–Fri 09:00 – 18:00",
    fallback: "Active · GHL-021",
  },
  attendanceHistory: [
    {
      date: "11 Dec",
      start: "09:00",
      end: "—",
      net: "In progress",
      source: "GHL",
      status: "Working" as const,
    },
    {
      date: "10 Dec",
      start: "09:02",
      end: "18:01",
      net: "8h 44m",
      source: "GHL",
      status: "Present" as const,
    },
    {
      date: "09 Dec",
      start: "09:18",
      end: "18:05",
      net: "8h 22m",
      source: "GHL",
      status: "Late" as const,
    },
    {
      date: "08 Dec",
      start: "09:00",
      end: "—",
      net: "—",
      source: "Manual fallback",
      status: "Incomplete" as const,
    },
    {
      date: "05 Dec",
      start: "08:58",
      end: "18:00",
      net: "8h 47m",
      source: "GHL",
      status: "Present" as const,
    },
  ],
  payrollStructure: [
    { label: "Basic salary", value: "$3,500" },
    { label: "Fixed allowances", value: "$400" },
    { label: "Overtime", value: "Per policy" },
    { label: "Deductions", value: "Authorized only" },
    { label: "Payment frequency", value: "Monthly" },
  ],
  payrollHistory: [
    {
      month: "Nov 2026",
      gross: "$4,020",
      deductions: "$360",
      net: "$3,660",
      status: "Published" as const,
    },
    {
      month: "Oct 2026",
      gross: "$3,980",
      deductions: "$340",
      net: "$3,640",
      status: "Published" as const,
    },
    {
      month: "Sep 2026",
      gross: "$3,900",
      deductions: "$320",
      net: "$3,580",
      status: "Published" as const,
    },
  ],
  documents: [
    {
      name: "Employment contract",
      category: "Contract",
      verification: "Verified" as const,
      expiry: "—",
      actions: ["View"] as const,
    },
    {
      name: "National ID copy",
      category: "Identity",
      verification: "Pending verification" as const,
      expiry: "2031",
      actions: ["Verify", "Reject"] as const,
    },
    {
      name: "Degree certificate",
      category: "Education",
      verification: "Verified" as const,
      expiry: "—",
      actions: ["View"] as const,
    },
    {
      name: "Experience certificate",
      category: "Experience",
      verification: "Replacement required" as const,
      expiry: "—",
      actions: ["View"] as const,
    },
    {
      name: "Passport",
      category: "Identity",
      verification: "Expired" as const,
      expiry: "Nov 2026",
      actions: ["Request new"] as const,
    },
  ],
  requests: [
    {
      id: "GHL-021",
      type: "Attendance issue",
      linkedRecord: "Attendance 11 Dec",
      status: "Fallback active" as const,
      updated: "11 Dec",
    },
    {
      id: "CR-014",
      type: "Timesheet correction",
      linkedRecord: "Timesheet 02 Dec",
      status: "Pending" as const,
      updated: "09 Dec",
    },
    {
      id: "ST-012",
      type: "Support ticket",
      linkedRecord: "—",
      status: "In progress" as const,
      updated: "07 Dec",
    },
    {
      id: "PC-009",
      type: "Profile change",
      linkedRecord: "Phone number",
      status: "Pending" as const,
      updated: "09 Dec",
    },
  ],
  activityHistory: [
    {
      date: "09 Dec",
      action: "Correction approved",
      by: "HR · F. Ali",
      previous: "Break end 02:10 PM",
      next: "02:00 PM",
      reason: "Employee evidence",
    },
    {
      date: "01 Dec",
      action: "Profile updated",
      by: "HR · F. Ali",
      previous: "Phone +92 300 1111111",
      next: "+92 300 0000000",
      reason: "Employee request",
    },
    {
      date: "01 Sep",
      action: "Manager changed",
      by: "HR · F. Ali",
      previous: "Bilal Raza",
      next: "Ahmed Ali",
      reason: "Team change",
    },
    {
      date: "03 May",
      action: "Status changed",
      by: "HR · F. Ali",
      previous: "Probation",
      next: "Active",
      reason: "Probation completed",
    },
  ],
  needsAttention: [
    {
      label: "Attendance issue GHL-021",
      action: "Review" as const,
      href: "/hr/attendance",
      badge: null,
    },
    {
      label: "Document: Experience certificate",
      action: null,
      href: null,
      badge: "Replacement requested",
    },
    {
      label: "Leave LV-031 pending",
      action: "Review" as const,
      href: "/hr/leave",
      badge: null,
    },
  ],
  payrollNote:
    "Salary details appear only with salary permission. Open the Payroll tab to view the structure and history.",
  recentActivity: [
    { text: "Profile updated by HR", time: "09 Dec" },
    { text: "Correction CR-014 approved", time: "08 Dec" },
  ],
  tabs: [
    "Overview",
    "Personal Information",
    "Employment",
    "Attendance",
    "Leave",
    "Payroll",
    "Documents",
    "Requests",
    "Activity History",
  ] as const,
};

export type HrOrgStatus = "Active" | "Inactive";

export type HrDepartment = {
  id: string;
  name: string;
  head: string | null;
  employees: number;
  status: HrOrgStatus;
  preview: { name: string; role: string }[];
};

export type HrDesignation = {
  id: string;
  name: string;
  department: string;
  employees: number;
  status: HrOrgStatus;
};

export const hrDepartments: HrDepartment[] = [
  {
    id: "construction",
    name: "Construction / Field",
    head: "John Smith",
    employees: 14,
    status: "Active",
    preview: [
      { name: "John Smith", role: "Manager" },
      { name: "Bilal Raza", role: "Engineer" },
    ],
  },
  {
    id: "operations",
    name: "Operations",
    head: "Ahmed Ali",
    employees: 12,
    status: "Active",
    preview: [
      { name: "Ahmed Ali", role: "Manager" },
      { name: "Sarah Khan", role: "Coordinator" },
    ],
  },
  {
    id: "sales",
    name: "Sales & Marketing",
    head: null,
    employees: 7,
    status: "Active",
    preview: [
      { name: "Fatima Noor", role: "Lead" },
      { name: "Omar Sheikh", role: "Executive" },
    ],
  },
  {
    id: "finance",
    name: "Finance",
    head: "Maria Lopez",
    employees: 5,
    status: "Active",
    preview: [
      { name: "Maria Lopez", role: "Accountant" },
      { name: "Hassan Iqbal", role: "Analyst" },
    ],
  },
  {
    id: "hr",
    name: "Human Resources",
    head: "Fatima Ali",
    employees: 4,
    status: "Active",
    preview: [
      { name: "Fatima Ali", role: "Manager" },
      { name: "Ayesha Noor", role: "Officer" },
    ],
  },
];

export const hrDesignations: HrDesignation[] = [
  {
    id: "ops-manager",
    name: "Operations Manager",
    department: "Operations",
    employees: 1,
    status: "Active",
  },
  {
    id: "site-coordinator",
    name: "Site Coordinator",
    department: "Operations",
    employees: 3,
    status: "Active",
  },
  {
    id: "project-engineer",
    name: "Project Engineer",
    department: "Construction / Field",
    employees: 6,
    status: "Active",
  },
  {
    id: "accountant",
    name: "Accountant",
    department: "Finance",
    employees: 2,
    status: "Active",
  },
  {
    id: "sales-executive",
    name: "Sales Executive",
    department: "Sales & Marketing",
    employees: 4,
    status: "Active",
  },
];

export const hrEmployeeDialogs = [
  {
    id: "deactivate",
    title: "Deactivate employee?",
    body: "Sarah Khan will lose portal access. Attendance, payroll and history stay on record.",
    cancelLabel: "Cancel",
    confirmLabel: "Deactivate",
  },
  {
    id: "attendance-method",
    title: "Change attendance method?",
    body: "Applies going forward only. Past records are not rewritten, and the change is audited.",
    cancelLabel: "Cancel",
    confirmLabel: "Confirm",
  },
  {
    id: "request-department",
    title: "Request new department",
    body: "Sent to Super Admin for approval. Add a name and a reason.",
    cancelLabel: "Cancel",
    confirmLabel: "Send request",
  },
  {
    id: "created",
    title: "Employee created",
    body: "EMP-0156 was created. Portal access is activated after the account is set up.",
    cancelLabel: null,
    confirmLabel: "View employee",
  },
] as const;

export const hrFormSections = [
  { id: "basic", letter: "A", label: "Basic" },
  { id: "employment", letter: "B", label: "Employment" },
  { id: "attendance", letter: "C", label: "Attendance" },
  { id: "salary", letter: "D", label: "Salary" },
  { id: "emergency", letter: "E", label: "Emergency" },
  { id: "documents", letter: "F", label: "Documents" },
] as const;
