export const employeeAccountProfile = {
  email: "sarah@crescent.example",
  username: "sarah.khan",
  status: "Active",
  lastLogin: "11 Dec 2026, 08:52",
} as const;

export type SessionBadge = "Current session" | "Active";

export type ActiveSession = {
  id: string;
  device: string;
  loginTime: string;
  lastActivity: string;
  badge: SessionBadge;
  canSignOut: boolean;
};

export const activeSessions: ActiveSession[] = [
  {
    id: "s1",
    device: "Chrome on Windows",
    loginTime: "11 Dec 08:52",
    lastActivity: "Just now",
    badge: "Current session",
    canSignOut: false,
  },
  {
    id: "s2",
    device: "Safari on iPhone",
    loginTime: "10 Dec 18:10",
    lastActivity: "10 Dec 19:02",
    badge: "Active",
    canSignOut: true,
  },
];

export const sessionBadgeStyles: Record<SessionBadge, string> = {
  "Current session": "bg-[#e8f5e9] text-[#2e7d32]",
  Active: "bg-[#ececec] text-[#616161]",
};

export type LoginResult = "Success" | "Failed";

export type LoginHistoryRow = {
  id: string;
  dateTime: string;
  device: string;
  result: LoginResult;
  sessionStatus: string;
};

export const loginHistoryRows: LoginHistoryRow[] = [
  {
    id: "l1",
    dateTime: "11 Dec 08:52",
    device: "Chrome on Windows",
    result: "Success",
    sessionStatus: "Active",
  },
  {
    id: "l2",
    dateTime: "10 Dec 18:10",
    device: "Safari on iPhone",
    result: "Success",
    sessionStatus: "Active",
  },
  {
    id: "l3",
    dateTime: "09 Dec 21:30",
    device: "Unknown browser",
    result: "Failed",
    sessionStatus: "—",
  },
  {
    id: "l4",
    dateTime: "07 Dec 09:00",
    device: "Edge on Windows",
    result: "Success",
    sessionStatus: "Ended",
  },
];

export const loginResultStyles: Record<LoginResult, string> = {
  Success: "bg-[#e8f5e9] text-[#2e7d32]",
  Failed: "bg-[#f3ecd0] text-[#7a6b1a]",
};
