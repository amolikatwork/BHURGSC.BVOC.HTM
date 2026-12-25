export interface FacultyMember {
  id: string;
  name: string;
  initials: string;
  designation: string;
  roleTag: string;
  specialization: string[];
  officeHours: string;
  email: string;
  bio: string;
}

export interface SocietyMember {
  id: string;
  name: string;
  initials: string;
  role: string;
  batch: string;
  focusArea: string;
  responsibilities: string;
}

export interface SocietyInitiative {
  title: string;
  description: string;
  cadence: string;
}

// Placeholder profiles structured for easy replacement with official RGSC BHU faculty & student roster.
export const FACULTY_TEAM: FacultyMember[] = [
  {
    id: "fac-01",
    name: "Dr. Arvind Kumar Mishra",
    initials: "AM",
    designation: "Coordinator & Senior Faculty Advisor",
    roleTag: "Program Coordinator",
    specialization: ["Tourism Policy & Law", "Heritage Conservation", "Destination Planning"],
    officeHours: "Mon & Wed, 2:00 PM – 4:00 PM",
    email: "coordinator.htm.rgsc@bhu.ac.in",
    bio: "Guides curriculum alignment, academic field tours, and institutional partnerships across the Banaras–Vindhya tourism corridor.",
  },
  {
    id: "fac-02",
    name: "Dr. Kavita Sharma",
    initials: "KS",
    designation: "Assistant Professor",
    roleTag: "Faculty · Hospitality",
    specialization: ["Front Office Operations", "CRM & Service Quality", "Cashiering & Audit"],
    officeHours: "Tue & Thu, 11:30 AM – 1:30 PM",
    email: "kavita.htm.rgsc@bhu.ac.in",
    bio: "Leads practical hospitality labs, internship mentorship, and service-excellence evaluation for undergraduate cohorts.",
  },
  {
    id: "fac-03",
    name: "Mr. Rohan Tiwari",
    initials: "RT",
    designation: "Assistant Professor",
    roleTag: "Faculty · Aviation & IT",
    specialization: ["IATA Fare Construction", "Hospitality IT & CRS", "Revenue Analytics"],
    officeHours: "Wed & Fri, 1:00 PM – 3:00 PM",
    email: "rohan.htm.rgsc@bhu.ac.in",
    bio: "Mentors students on airline geography, hotel reservation ecosystems, digital distribution, and spreadsheet-based yield modeling.",
  },
  {
    id: "fac-04",
    name: "Dr. Meera Pandey",
    initials: "MP",
    designation: "Assistant Professor",
    roleTag: "Faculty · Management",
    specialization: ["Tourism Finance", "Eco-Tourism & Sustainability", "Team Building"],
    officeHours: "Mon & Thu, 3:00 PM – 4:30 PM",
    email: "meera.htm.rgsc@bhu.ac.in",
    bio: "Supervises Semester 6 dissertations, community-based tourism fieldwork, and organizational behavior workshops.",
  },
];

export const SOCIETY_CORE: SocietyMember[] = [
  {
    id: "soc-01",
    name: "Aditya Narayan Verma",
    initials: "AV",
    role: "President, Tourism Society",
    batch: "Batch 2023–26",
    focusArea: "Strategy & External Relations",
    responsibilities: "Coordinates flagship academic tours, inter-department collaborations, and faculty liaison.",
  },
  {
    id: "soc-02",
    name: "Shreya Singh",
    initials: "SS",
    role: "Vice President",
    batch: "Batch 2023–26",
    focusArea: "Academic Clubs & Workshops",
    responsibilities: "Oversees peer-study circles, guest talk logistics, and junior batch onboarding.",
  },
  {
    id: "soc-03",
    name: "Prakhar Dubey",
    initials: "PD",
    role: "General Secretary",
    batch: "Batch 2024–27",
    focusArea: "Events & Operations",
    responsibilities: "Manages event checklists, campus tournament hospitality desks, and consent-form records.",
  },
  {
    id: "soc-04",
    name: "Ananya Srivastava",
    initials: "AS",
    role: "Editorial & Newsletter Lead",
    batch: "Batch 2024–27",
    focusArea: "The Vindhya Dispatch",
    responsibilities: "Curates semester newsletters, field tour essays, and student achievement stories.",
  },
  {
    id: "soc-05",
    name: "Harshvardhan Patel",
    initials: "HP",
    role: "Media & Documentation Head",
    batch: "Batch 2024–27",
    focusArea: "Visual Archive & Social",
    responsibilities: "Directs YouTube recaps, Instagram reels, and heritage photo archives across field visits.",
  },
  {
    id: "soc-06",
    name: "Neha Kumari",
    initials: "NK",
    role: "Treasurer & Logistics Coordinator",
    batch: "Batch 2025–28",
    focusArea: "Budgeting & Hospitality",
    responsibilities: "Tracks society budgets, vendor quotes, zero-waste supplies, and visitor welcome kits.",
  },
];

export const SOCIETY_INITIATIVES: SocietyInitiative[] = [
  {
    title: "The Vindhya Dispatch",
    description: "Student-edited biannual newsletter capturing field surveys, academic milestones, and career spotlights.",
    cadence: "Biannual",
  },
  {
    title: "Kashi Heritage Walks",
    description: "Peer-led dawn interpretation walks sharpening guiding confidence, historical accuracy, and storytelling.",
    cadence: "Monthly (Odd Sem)",
  },
  {
    title: "Aviation & CRS Peer Clinics",
    description: "Focused lab revision sessions supporting IATA fare calculations, hotel reservation tools, and viva prep.",
    cadence: "Pre-Exam Weeks",
  },
  {
    title: "VPL3 & Campus Hospitality Desk",
    description: "Hands-on live event execution managing protocol, scheduling, and sustainable catering across RGSC.",
    cadence: "Annual Flagship",
  },
];
