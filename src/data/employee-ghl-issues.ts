export type GhlIssueStatus = "Fallback active" | "Resolved" | "HR verifying";

export type GhlIssueReport = {
  id: string;
  category: string;
  date: string;
  status: GhlIssueStatus;
};

export const ghlIssueReports: GhlIssueReport[] = [
  {
    id: "GHL-021",
    category: "Missing start-day event",
    date: "11 Dec",
    status: "Fallback active",
  },
  {
    id: "GHL-017",
    category: "Connection failure",
    date: "24 Nov",
    status: "Resolved",
  },
];

export const ghlIssueStatusStyles: Record<GhlIssueStatus | "Done" | "In progress" | "Pending", string> = {
  "Fallback active": "bg-[#f3ecd0] text-[#7a6b1a]",
  Resolved: "bg-[#e8f5e9] text-[#2e7d32]",
  "HR verifying": "bg-[#f3ecd0] text-[#7a6b1a]",
  Done: "bg-[#e8f5e9] text-[#2e7d32]",
  "In progress": "bg-[#f3ecd0] text-[#7a6b1a]",
  Pending: "bg-[#ececec] text-[#616161]",
};

export const ghlIssueSelected = {
  id: "GHL-021",
  reported: "11 Dec 09:20",
  fallbackPeriod: "11 Dec – open",
  status: "HR verifying" as const,
  progress: [
    { label: "Reported", tag: "Done" as const },
    { label: "Manual fallback enabled", tag: "Done" as const },
    { label: "HR verification", tag: "In progress" as const },
    { label: "Fallback closed, back to GHL", tag: "Pending" as const },
  ],
  hrResponse: {
    body: "We are checking the GHL log. Keep using manual attendance for now.",
    meta: "A. Malik · 11 Dec 10:05",
  },
} as const;
