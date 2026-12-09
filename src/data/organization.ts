export const organizationDepartments = [
  "Management",
  "Human Resources",
  "Finance & Accounting",
  "Administration",
  "Sales & Marketing",
  "Operations",
  "Construction / Field Operations",
  "Customer Support",
] as const;

export type OrganizationDesignation = {
  department: string;
  designation: string;
};

export const organizationDesignations: OrganizationDesignation[] = [
  { department: "Management", designation: "Director" },
  { department: "HR", designation: "HR Manager" },
  { department: "HR", designation: "HR Executive" },
  { department: "Finance", designation: "Accountant" },
  { department: "Operations", designation: "Operations Manager" },
  { department: "Construction", designation: "Project Manager" },
  { department: "Construction", designation: "Site Supervisor" },
  { department: "Construction", designation: "Technician" },
];

export type OrgChartNode = {
  title: string;
  subtitle: string;
};

export const organizationHead: OrgChartNode = {
  title: "Organization Head",
  subtitle: "Super Admin",
};

export const organizationChartChildren: OrgChartNode[] = [
  { title: "HR Manager", subtitle: "HR" },
  { title: "Operations Manager", subtitle: "Operations" },
  { title: "Finance Manager", subtitle: "Finance" },
  { title: "Sales Manager", subtitle: "Sales" },
];
