export const accountAnnouncementDialogs = [
  {
    id: "logout",
    title: "Log out?",
    body: "You will need to sign in again.",
    cancelLabel: "Stay",
    confirmLabel: "Log out",
  },
  {
    id: "sign-out-sessions",
    title: "Sign out other sessions?",
    body: "Other devices will be signed out.",
    cancelLabel: "Cancel",
    confirmLabel: "Sign out",
  },
  {
    id: "password-updated",
    title: "Password updated",
    body: "Use your new password next time.",
    cancelLabel: null,
    confirmLabel: "Done",
  },
  {
    id: "acknowledge",
    title: "Acknowledge notice?",
    body: "Your name and time will be recorded.",
    cancelLabel: "Cancel",
    confirmLabel: "Acknowledge",
  },
] as const;
