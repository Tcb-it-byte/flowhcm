import type { HrCandidateStage } from "@/data/hr-recruitment";

export const hrRecruitmentDialogs = [
  {
    id: "schedule",
    title: "Schedule interview",
    body: "Interviewer, date, time and notes. The candidate stage updates to Interview.",
    cancelLabel: "Cancel",
    confirmLabel: "Schedule",
  },
  {
    id: "reject",
    title: "Reject candidate?",
    body: "Add a reason. The candidate moves to Rejected and stays on record.",
    cancelLabel: "Cancel",
    confirmLabel: "Reject",
  },
  {
    id: "convert",
    title: "Convert to employee?",
    body: "Creates an employee record for Nida Anwar with the onboarding details.",
    cancelLabel: "Cancel",
    confirmLabel: "Convert",
  },
  {
    id: "joining",
    title: "Send joining instructions?",
    body: "An email goes to the candidate with joining details.",
    cancelLabel: "Cancel",
    confirmLabel: "Send",
  },
] as const;

export const hrCandidateDetail = {
  id: "c-imran",
  name: "Imran Qureshi",
  stage: "Interview" as HrCandidateStage,
  stages: [
    "Applied",
    "Screening",
    "Shortlisted",
    "Interview",
    "Selected",
    "Offer sent",
    "Hired",
  ] as const,
  info: {
    email: "imran@example.com",
    phone: "+92 300 1111111",
    position: "Site Engineer",
    experience: "6 years",
    skills: "AutoCAD, supervision",
  },
  feedback: {
    header: "Round 1 · A. Ali · 09 Dec",
    tone: "Positive" as const,
    body: "Strong site experience. Needs a salary discussion.",
  },
  scheduleDefaults: {
    interviewer: "Ahmed Ali",
    date: "14 Dec 2026",
    time: "11:00 AM",
    notes: "Round 2: technical",
  },
};

export type HrOnboardingStatus = "Done" | "Pending" | "In progress";

export type HrOnboardingStep = {
  step: string;
  detail: string;
  status: HrOnboardingStatus;
  action: string | null;
};

export const hrOnboarding = {
  candidateName: "Nida Anwar",
  heading: "Candidate hired as Site Engineer",
  steps: [
    {
      step: "Assign employee ID",
      detail: "EMP-0157",
      status: "Done" as const,
      action: null,
    },
    {
      step: "Employment details",
      detail: "Department, designation, manager",
      status: "Done" as const,
      action: "Edit",
    },
    {
      step: "Assign shift",
      detail: "09:00 – 18:00",
      status: "Done" as const,
      action: null,
    },
    {
      step: "Configure attendance method",
      detail: "GHL or manual",
      status: "Pending" as const,
      action: "Set",
    },
    {
      step: "Add salary structure",
      detail: "Salary permission",
      status: "Pending" as const,
      action: "Add",
    },
    {
      step: "Upload required documents",
      detail: "3 of 5 received",
      status: "In progress" as const,
      action: "Request",
    },
    {
      step: "Create employee login",
      detail: "Portal account",
      status: "Pending" as const,
      action: "Create",
    },
    {
      step: "Send joining instructions",
      detail: "Email",
      status: "Pending" as const,
      action: "Send",
    },
  ] satisfies HrOnboardingStep[],
};
