export const validationErrorFields = [
  {
    id: "leave-type",
    label: "Leave type *",
    value: "",
    placeholder: "Select a type",
    error: "Leave type is required",
  },
  {
    id: "end-date",
    label: "End date *",
    value: "20 Dec 2026",
    placeholder: "",
    error: "End date cannot be before start date",
  },
  {
    id: "reason",
    label: "Reason *",
    value: "",
    placeholder: "",
    error: "Please add a reason",
  },
] as const;

export const feedbackToasts = [
  {
    id: "success",
    tone: "success" as const,
    message: "Leave request submitted",
  },
  {
    id: "error",
    tone: "error" as const,
    message: "Could not submit request. Try again.",
    action: "Retry",
  },
  {
    id: "info-1",
    tone: "neutral" as const,
    message: "Correction CR-014 sent to HR",
  },
  {
    id: "info-2",
    tone: "neutral" as const,
    message: "Saved draft",
  },
] as const;
