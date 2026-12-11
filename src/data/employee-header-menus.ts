export const headerMenuNotifications = [
  {
    id: "hn1",
    title: "New payslip available",
    time: "10 min ago",
  },
  {
    id: "hn2",
    title: "LV-027 approved",
    time: "2 h ago",
  },
  {
    id: "hn3",
    title: "Correction CR-014 received",
    time: "Yesterday",
  },
] as const;

export const headerProfileLinks = [
  { href: "/employee/profile", label: "My profile" },
  { href: "/employee/account", label: "Account & security" },
  { href: "/employee/support", label: "Help & support" },
] as const;
