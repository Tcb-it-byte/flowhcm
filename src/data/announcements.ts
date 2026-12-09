export type AnnouncementStatus = "Published" | "Draft" | "Scheduled";

export type AnnouncementRecord = {
  title: string;
  status: AnnouncementStatus;
};

export const announcementRecords: AnnouncementRecord[] = [
  { title: "Company holiday", status: "Published" },
  { title: "New HR policy", status: "Draft" },
  { title: "Payroll processing notice", status: "Scheduled" },
];

export const announcementAudiences = [
  "All employees",
  "HR only",
  "Selected departments",
  "Selected employees",
] as const;

export const announcementPriorities = ["Normal"] as const;

export const announcementStatuses = ["Draft", "Published", "Scheduled"] as const;
