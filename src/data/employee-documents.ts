export type DocumentVerification = "Verified" | "Pending" | "Replacement requested";

export type EmployeeDocument = {
  id: string;
  name: string;
  category: string;
  uploadedBy: string;
  uploadDate: string;
  verification: DocumentVerification;
  expiry: string;
};

export const documentCategories = [
  "All",
  "Employment contract",
  "Offer letter",
  "Identity",
  "Education",
  "Experience",
  "Company policies",
  "HR letters",
  "Payslips",
  "Other",
] as const;

export const employeeDocuments: EmployeeDocument[] = [
  {
    id: "doc-contract",
    name: "Employment contract",
    category: "Employment contract",
    uploadedBy: "HR",
    uploadDate: "12 Jan 2026",
    verification: "Verified",
    expiry: "—",
  },
  {
    id: "doc-offer",
    name: "Offer letter",
    category: "Offer letter",
    uploadedBy: "HR",
    uploadDate: "10 Jan 2026",
    verification: "Verified",
    expiry: "—",
  },
  {
    id: "doc-id",
    name: "National ID copy",
    category: "Identity",
    uploadedBy: "Employee",
    uploadDate: "12 Jan 2026",
    verification: "Verified",
    expiry: "2031",
  },
  {
    id: "doc-experience",
    name: "Experience certificate",
    category: "Experience",
    uploadedBy: "Employee",
    uploadDate: "14 Jan 2026",
    verification: "Replacement requested",
    expiry: "—",
  },
];

export const documentVerificationStyles: Record<DocumentVerification, string> = {
  Verified: "bg-[#e8f5e9] text-[#2e7d32]",
  Pending: "bg-[#f3ecd0] text-[#7a6b1a]",
  "Replacement requested": "bg-[#f3ecd0] text-[#7a6b1a]",
};

export const documentDetail = {
  title: "Document • Experience Certificate",
  category: "Experience",
  uploadedBy: "Employee",
  uploadDate: "14 Jan 2026",
  verification: "Replacement requested" as DocumentVerification,
  expiry: "—",
  note: "HR note: please upload a stamped copy. Replace is enabled only while HR has requested it.",
} as const;

export const documentUploadDefaults = {
  category: "Experience",
  name: "Experience certificate",
  issueDate: "15 Jun 2024",
  expiryDate: "—",
  notes: "Updated version with company stamp.",
} as const;

export const documentRules = [
  "Stored privately, no public links",
  "Allowed types and size limit apply",
  "Access uses short-lived signed links",
  "HR-issued documents cannot be deleted",
  "New uploads start as Pending verification",
] as const;

export const documentsBanner = {
  text: "HR has requested a replacement: Experience certificate",
  cta: "Upload now",
} as const;
