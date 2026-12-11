export const hrRecruitmentMetrics = [
  { label: "Open positions", value: "4" },
  { label: "Total applicants", value: "62" },
  { label: "Shortlisted", value: "14" },
  { label: "Interviews scheduled", value: "6" },
  { label: "Selected", value: "3" },
  { label: "Offers sent", value: "2" },
  { label: "Positions filled", value: "1" },
  { label: "Rejected", value: "21" },
] as const;

export const hrHiringPipeline = [
  { label: "Applied", count: 62 },
  { label: "Screening", count: 37 },
  { label: "Shortlisted", count: 14 },
  { label: "Interview", count: 6 },
  { label: "Selected", count: 3 },
  { label: "Offer sent", count: 2 },
  { label: "Hired", count: 1 },
] as const;

export const hrUpcomingInterviews = [
  {
    name: "Imran Qureshi",
    role: "Site Engineer",
    when: "Mon 14 Dec, 11:00",
  },
  {
    name: "Hina Shah",
    role: "Accountant",
    when: "Tue 15 Dec, 14:00",
  },
  {
    name: "Zain Malik",
    role: "Sales Exec.",
    when: "Wed 16 Dec, 10:30",
  },
] as const;

export type HrJobStatus = "Open" | "Closed" | "Draft";

export type HrJobOpening = {
  id: string;
  title: string;
  department: string;
  type: string;
  vacancies: number;
  deadline: string;
  applicants: number;
  status: HrJobStatus;
};

export const hrJobOpenings: HrJobOpening[] = [
  {
    id: "job-site-engineer",
    title: "Site Engineer",
    department: "Construction / Field",
    type: "Full time",
    vacancies: 2,
    deadline: "31 Dec",
    applicants: 21,
    status: "Open",
  },
  {
    id: "job-accountant",
    title: "Accountant",
    department: "Finance",
    type: "Full time",
    vacancies: 1,
    deadline: "20 Dec",
    applicants: 14,
    status: "Open",
  },
  {
    id: "job-sales",
    title: "Sales Executive",
    department: "Sales & Marketing",
    type: "Part time",
    vacancies: 1,
    deadline: "15 Jan",
    applicants: 19,
    status: "Open",
  },
  {
    id: "job-admin",
    title: "Admin Assistant",
    department: "Admin",
    type: "Contract",
    vacancies: 1,
    deadline: "10 Dec",
    applicants: 8,
    status: "Closed",
  },
];

export const hrNewJobDefaults = {
  title: "Site Engineer",
  department: "Construction / Field",
  employmentType: "Full time",
  vacancies: "2",
  salaryRange: "Not disclosed",
  deadline: "31 Dec 2026",
  skills: "Site supervision, AutoCAD",
  description: "",
  status: "Draft",
} as const;

export type HrCandidateStage =
  | "Applied"
  | "Screening"
  | "Shortlisted"
  | "Interview"
  | "Selected"
  | "Offer sent"
  | "Hired"
  | "Rejected";

export type HrCandidate = {
  id: string;
  name: string;
  position: string;
  experience: string;
  skills: string;
  stage: HrCandidateStage;
  applied: string;
};

export const hrCandidatePipeline = [
  { stage: "Applied" as const, count: 24 },
  { stage: "Screening" as const, count: 14 },
  { stage: "Shortlisted" as const, count: 14 },
  { stage: "Interview" as const, count: 6 },
  { stage: "Selected" as const, count: 3 },
  { stage: "Offer sent" as const, count: 2 },
  { stage: "Hired" as const, count: null },
  { stage: "Rejected" as const, count: 21 },
];

export const hrCandidates: HrCandidate[] = [
  {
    id: "c-imran",
    name: "Imran Qureshi",
    position: "Site Engineer",
    experience: "6 yrs",
    skills: "AutoCAD, supervision",
    stage: "Interview",
    applied: "02 Dec",
  },
  {
    id: "c-hina",
    name: "Hina Shah",
    position: "Accountant",
    experience: "4 yrs",
    skills: "Tally, taxation",
    stage: "Interview",
    applied: "03 Dec",
  },
  {
    id: "c-zain",
    name: "Zain Malik",
    position: "Sales Executive",
    experience: "3 yrs",
    skills: "CRM, negotiation",
    stage: "Shortlisted",
    applied: "04 Dec",
  },
  {
    id: "c-nida",
    name: "Nida Anwar",
    position: "Site Engineer",
    experience: "8 yrs",
    skills: "Planning, BOQ",
    stage: "Selected",
    applied: "28 Nov",
  },
  {
    id: "c-usman",
    name: "Usman Tariq",
    position: "Accountant",
    experience: "2 yrs",
    skills: "Excel",
    stage: "Rejected",
    applied: "29 Nov",
  },
];
