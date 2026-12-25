export type DocumentCategory =
  | "Syllabus"
  | "Academic Calendar"
  | "Internship & NOC"
  | "Student Guidelines"
  | "Field Visits"
  | "Exams & Fees";

export interface PortalDocument {
  id: string;
  title: string;
  category: DocumentCategory;
  description: string;
  lastUpdated: string;
  fileType: "PDF" | "DOCX" | "Drive";
  fileSize: string;
  href: string;
  driveUrl?: string;
  essential?: boolean;
}

export const DOCUMENTS: PortalDocument[] = [
  {
    id: "doc-01",
    title: "B.Voc HTM Complete 6-Semester Syllabus",
    category: "Syllabus",
    description: "Official course structure, credit distribution, theory vs. skill breakdown, and subject syllabi for all semesters.",
    lastUpdated: "Aug 2026",
    fileType: "PDF",
    fileSize: "2.1 MB",
    href: "/assets/documents/bvoc-htm-syllabus-rgsc-bhu.pdf",
    essential: true,
  },
  {
    id: "doc-02",
    title: "RGSC BHU Academic Calendar (2026–27)",
    category: "Academic Calendar",
    description: "Key semester start/end dates, mid-semester windows, university holidays, and end-semester exam periods.",
    lastUpdated: "Jul 2026",
    fileType: "PDF",
    fileSize: "680 KB",
    href: "/assets/documents/rgsc-academic-calendar-2026-27.pdf",
    essential: true,
  },
  {
    id: "doc-03",
    title: "Industrial Training & Internship NOC Format",
    category: "Internship & NOC",
    description: "Standard No Objection Certificate request format required before joining hotels, airlines, or travel firms.",
    lastUpdated: "Nov 2026",
    fileType: "PDF",
    fileSize: "240 KB",
    href: "/assets/documents/internship-noc-format.pdf",
    driveUrl: "https://drive.google.com/",
    essential: true,
  },
  {
    id: "doc-04",
    title: "Internship Completion & Logbook Template",
    category: "Internship & NOC",
    description: "Weekly training log sheet, supervisor evaluation rubric, and final report cover-page guidelines.",
    lastUpdated: "Oct 2026",
    fileType: "PDF",
    fileSize: "410 KB",
    href: "/assets/documents/internship-logbook-template.pdf",
  },
  {
    id: "doc-05",
    title: "Bonafide Certificate & Campus ID Guidelines",
    category: "Student Guidelines",
    description: "Step-by-step instructions, verification attachments, and office timings for bonafide letters and ID renewals.",
    lastUpdated: "Sep 2026",
    fileType: "PDF",
    fileSize: "310 KB",
    href: "/assets/documents/bonafide-id-guidelines.pdf",
  },
  {
    id: "doc-06",
    title: "Field Trip Parent Consent & Safety Form",
    category: "Field Visits",
    description: "Mandatory signed consent form, emergency contact sheet, and medical declaration for outstation study tours.",
    lastUpdated: "Dec 2026",
    fileType: "PDF",
    fileSize: "290 KB",
    href: "/assets/documents/field-trip-consent-form.pdf",
    essential: true,
  },
  {
    id: "doc-07",
    title: "Field Visit Packing & Code of Conduct Note",
    category: "Field Visits",
    description: "Dress code expectations, documentation kit list, photography etiquette, and faculty reporting protocols.",
    lastUpdated: "Nov 2026",
    fileType: "PDF",
    fileSize: "260 KB",
    href: "/assets/documents/field-visit-conduct-note.pdf",
  },
  {
    id: "doc-08",
    title: "Semester Fee Payment & Examination Form Checklist",
    category: "Exams & Fees",
    description: "Pre-submission checklist covering fee receipts, attendance clearance, subject code verification, and admit cards.",
    lastUpdated: "Dec 2026",
    fileType: "PDF",
    fileSize: "340 KB",
    href: "/assets/documents/fee-exam-checklist.pdf",
    essential: true,
  },
  {
    id: "doc-09",
    title: "Dissertation Formatting & Citation Manual",
    category: "Student Guidelines",
    description: "Margin specs, chapter hierarchy, APA referencing rules, and binding instructions for Semester 6 projects.",
    lastUpdated: "Oct 2026",
    fileType: "PDF",
    fileSize: "520 KB",
    href: "/assets/documents/dissertation-formatting-manual.pdf",
  },
];
