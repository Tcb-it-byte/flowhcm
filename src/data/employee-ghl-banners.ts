export type GhlBannerTone = "success" | "warning";
export type GhlBannerAction = {
  label: string;
  href?: string;
  variant: "primary" | "outline";
};

export type GhlStatusBanner = {
  id: string;
  title: string;
  body: string;
  tone: GhlBannerTone;
  action?: GhlBannerAction;
};

export const ghlStatusBanners: GhlStatusBanner[] = [
  {
    id: "active",
    title: "GHL Tracking Active",
    body: "Events are arriving normally. Last event 11:15 AM.",
    tone: "success",
  },
  {
    id: "missing",
    title: "Attendance Event Missing",
    body: "Your start-day event was not received.",
    tone: "warning",
    action: {
      label: "Report issue",
      href: "/employee/attendance/report-issue",
      variant: "primary",
    },
  },
  {
    id: "sync",
    title: "GHL Synchronization Issue",
    body: "Attendance events are delayed or not syncing.",
    tone: "warning",
    action: {
      label: "Report issue",
      href: "/employee/attendance/report-issue",
      variant: "primary",
    },
  },
  {
    id: "manual",
    title: "Temporary Manual Mode",
    body: "Manual attendance is available while HR reviews your report.",
    tone: "warning",
    action: {
      label: "Use manual attendance",
      href: "/employee/attendance/manual",
      variant: "primary",
    },
  },
  {
    id: "restored",
    title: "GHL Tracking Restored",
    body: "HR closed the fallback period. Normal GHL tracking resumed.",
    tone: "success",
    action: {
      label: "View details",
      href: "/employee/attendance",
      variant: "outline",
    },
  },
];

export const ghlBannerToneStyles: Record<
  GhlBannerTone,
  { shell: string; title: string; body: string }
> = {
  success: {
    shell: "border-[#c8e6c9] bg-[#e8f5e9]",
    title: "text-[#1b5e20]",
    body: "text-[#2e7d32]",
  },
  warning: {
    shell: "border-[#e8dfb0] bg-[#f3ecd0]",
    title: "text-[#5c4f10]",
    body: "text-[#6f5f12]",
  },
};
