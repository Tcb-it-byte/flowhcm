export const supportTicketDetail = {
  id: "ST-012",
  title: "Ticket ST-012",
  subject: "Break time not recorded",
  category: "Break-time issue",
  status: "In progress",
  assignedHr: "A. Malik",
  lastUpdate: "07 Dec",
  attachments: "1",
  note: "Reopen is shown only if company policy allows.",
  messages: [
    {
      id: "m1",
      from: "You",
      meta: "You • 07 Dec",
      body: "My 1:30 PM break did not show on the timeline.",
      side: "you" as const,
    },
    {
      id: "m2",
      from: "HR",
      meta: "HR • A. Malik • 07 Dec",
      body: "Thanks, we are checking the GHL event log.",
      side: "hr" as const,
    },
  ],
} as const;
