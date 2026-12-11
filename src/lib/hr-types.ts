export type HrStatus = "Active" | "Inactive";

export type HrListItem = {
  id: string;
  employeeNo: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  department: string;
  departmentId: string | null;
  designation: string;
  joinedLabel: string;
  status: HrStatus;
  lastLogin: string;
  employmentStatus: string;
};

export type HrPermissionToggle = {
  id: string;
  label: string;
  enabled: boolean;
};

export type HrProfile = {
  id: string;
  userId: string;
  employeeNo: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  departmentId: string | null;
  department: string;
  designationId: string | null;
  designation: string;
  joined: string;
  joinedLabel: string;
  status: HrStatus;
  lastLogin: string;
  employmentStatus: string;
  failedLogins: number;
  locked: boolean;
  permissions: HrPermissionToggle[];
};

export type HrActivityRow = {
  id: string;
  date: string;
  action: string;
  module: string;
  record: string;
};

export type HrRequestStatusLabel = "Pending" | "Approved" | "Rejected";

export type HrRequestRow = {
  id: string;
  name: string;
  email: string;
  phone: string;
  requestedBy: string;
  department: string;
  designation: string;
  role: string;
  requestedOn: string;
  status: HrRequestStatusLabel;
};

export type OrgDepartment = {
  id: string;
  name: string;
};

export type OrgDesignation = {
  id: string;
  name: string;
  departmentId: string;
};

export type HrListResult = {
  items: HrListItem[];
  total: number;
  active: number;
  inactive: number;
  page: number;
  pageSize: number;
  pageCount: number;
};

export type HrRequestListResult = {
  items: HrRequestRow[];
  pending: number;
  approvedThisMonth: number;
  rejectedThisMonth: number;
};
