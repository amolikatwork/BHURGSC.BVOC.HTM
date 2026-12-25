export type NoticeCategory = "Exam" | "Field Visit" | "Submission" | "Deadline" | "Event" | "General";

export interface NoticeItem {
  id: string;
  category: NoticeCategory;
  title: string;
  summary: string;
  date: string;
  dueDate?: string;
  batchScope: string;
  pinned?: boolean;
  actionLabel?: string;
  actionHref?: string;
}

export const NOTICES: NoticeItem[] = [
  {
    id: "notice-01",
    category: "Exam",
    title: "End-Semester Examination Schedule (Odd Semester 2026–27) Published",
    summary:
      "Theory and practical timetables for Semesters 1, 3, and 5 are now live. Students must verify subject codes including TH 512, TH 513, TH 521, and TH 522 before the admit card deadline.",
    date: "2026-12-20",
    dueDate: "2027-01-06",
    batchScope: "Sem 1, 3 & 5",
    pinned: true,
    actionLabel: "View Exam Checklist",
    actionHref: "/documents",
  },
  {
    id: "notice-02",
    category: "Field Visit",
    title: "Sonbhadra Eco-Tourism & Heritage Survey — Consent Forms Due",
    summary:
      "Registered students for the two-day Vindhya–Sonbhadra academic field visit must submit signed parent consent forms and campus ID photocopies to the Tourism Society desk.",
    date: "2026-12-18",
    dueDate: "2026-12-30",
    batchScope: "Sem 4 & 6",
    pinned: true,
    actionLabel: "Download Consent Form",
    actionHref: "/documents",
  },
  {
    id: "notice-03",
    category: "Submission",
    title: "Internship Report & NOC Submission Window Open (Winter Training)",
    summary:
      "Students completing industrial exposure in hotels, airlines, or tour agencies must upload their signed logbooks and submit hard-bound copies with the faculty coordinator.",
    date: "2026-12-14",
    dueDate: "2027-01-12",
    batchScope: "Batch 2024–27",
    actionLabel: "Get NOC Format",
    actionHref: "/documents",
  },
  {
    id: "notice-04",
    category: "Event",
    title: "VPL3 2026 Inter-Department Tournament Fixtures & Volunteer Call",
    summary:
      "Team rosters and hospitality desk volunteer registrations for VPL3 2026 are open via the RGSC Tourism & Events cell. Orientation briefing takes place at the main seminar hall.",
    date: "2026-12-10",
    dueDate: "2027-01-03",
    batchScope: "All Batches",
    actionLabel: "See Events",
    actionHref: "/achievements-events",
  },
  {
    id: "notice-05",
    category: "Deadline",
    title: "Semester Fee Payment & Re-Registration Verification",
    summary:
      "Complete portal fee verification and retain your printed transaction slip for the departmental audit desk. Late fee rules apply strictly as per BHU academic calendar.",
    date: "2026-12-06",
    dueDate: "2027-01-08",
    batchScope: "All Batches",
    actionLabel: "Academic Calendar",
    actionHref: "/documents",
  },
];
