export type ProfileTabId = "personal" | "employment" | "bank" | "changes";

export type ChangeRequestStatus = "Pending" | "Approved" | "Rejected";

export const employeeProfileTabs = [
  { id: "personal" as const, label: "Personal", href: "/employee/profile" },
  {
    id: "employment" as const,
    label: "Employment",
    href: "/employee/profile?tab=employment",
  },
  {
    id: "bank" as const,
    label: "Bank / payment",
    href: "/employee/profile?tab=bank",
  },
  {
    id: "changes" as const,
    label: "Change requests",
    href: "/employee/profile?tab=changes",
  },
];

export const employeeProfilePersonal = {
  fullName: "Sarah Khan",
  employeeNo: "EMP-0142",
  designation: "Site Coordinator",
  department: "Operations",
  initials: "SK",
  dateOfBirth: "12 Mar 1996",
  phone: "+92 300 0000000",
  personalEmail: "sarah@example.com",
  address: "House 12, Street 4, Islamabad",
  emergencyContact: "Ali Khan - +92 301 0000000",
  footer: "Changes to these fields go to HR for approval.",
} as const;

export const employeeProfileEmployment = {
  employeeId: "EMP-0142",
  designation: "Site Coordinator",
  department: "Operations",
  reportingManager: "Ahmed Ali",
  joiningDate: "03 Feb 2025",
  employmentType: "Full time",
  employmentStatus: "Active",
  workLocation: "Head office",
  assignedShift: "09:00 – 18:00",
  attendanceMethod: "GHL integrated",
  footer:
    "These fields are read-only. Your attendance method can only be changed by HR.",
} as const;

export const employeeProfileBank = {
  bankName: "Example Bank",
  accountHolderName: "Sarah Khan",
  accountNumber: "•••• •••• •••• 4821",
  paymentMethod: "Bank transfer",
  footer:
    "Account details are masked. Updating bank details needs verification and creates an audit record.",
} as const;

export const profileChangeRequests: {
  id: string;
  field: string;
  submitted: string;
  status: ChangeRequestStatus;
  hrResponse: string;
}[] = [
  {
    id: "PC-009",
    field: "Phone number",
    submitted: "09 Dec",
    status: "Pending",
    hrResponse: "—",
  },
  {
    id: "PC-006",
    field: "Address",
    submitted: "14 Oct",
    status: "Approved",
    hrResponse: "Updated 15 Oct",
  },
  {
    id: "PC-002",
    field: "Emergency contact",
    submitted: "03 Jun",
    status: "Rejected",
    hrResponse: "Document unclear",
  },
];

export const changeRequestStatusStyles: Record<ChangeRequestStatus, string> = {
  Pending: "bg-[#f3ecd0] text-[#7a6b1a]",
  Approved: "bg-[#e8f5e9] text-[#2e7d32]",
  Rejected: "bg-[#ececec] text-[#616161]",
};

export const profileChangeFormDefaults = {
  fieldToChange: "Phone number",
  currentValue: "+92 300 0000000",
  newValue: "+92 311 0000000",
  reason: "Old number no longer in use.",
} as const;

export const fieldsNeedingHrApproval = [
  "Phone number",
  "Address",
  "Emergency contact",
  "Personal email",
  "Profile photo",
  "Bank details",
] as const;

export const fieldsNeedingHrApprovalNote =
  "Employee ID, designation, department, salary, joining date, status and attendance method cannot be changed here.";

export const documentsProfileDialogs = [
  {
    id: "uploaded",
    title: "Document uploaded",
    body: "Experience certificate was stored privately and is Pending verification.",
    cancelLabel: null,
    confirmLabel: "View documents",
  },
  {
    id: "change-sent",
    title: "Change request sent",
    body: "PC-009 was sent to HR. Your profile stays unchanged until it is approved.",
    cancelLabel: null,
    confirmLabel: "View requests",
  },
  {
    id: "discard",
    title: "Discard changes?",
    body: "Your unsent request will be lost.",
    cancelLabel: "Keep editing",
    confirmLabel: "Discard",
  },
] as const;

export function resolveProfileTab(
  tab: string | string[] | undefined,
): ProfileTabId {
  const value = Array.isArray(tab) ? tab[0] : tab;
  if (value === "employment" || value === "bank" || value === "changes") {
    return value;
  }
  return "personal";
}
