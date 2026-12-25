export type EntryKind = "Achievement" | "Event & Field Visit";

export interface AchievementEventItem {
  id: string;
  kind: EntryKind;
  category: string;
  title: string;
  date: string;
  location: string;
  batch: string;
  summary: string;
  details: string[];
  highlightMetric?: string;
  photos: {
    src: string;
    caption: string;
  }[];
}

export const ACHIEVEMENTS_EVENTS: AchievementEventItem[] = [
  {
    id: "ae-01",
    kind: "Event & Field Visit",
    category: "Sports & Campus Event",
    title: "VPL3 2026 — Inter-Department Premier League",
    date: "January 2026",
    location: "RGSC BHU Sports Ground, Barkachha",
    batch: "All Batches",
    summary:
      "Third edition of the flagship student-led campus tournament featuring cross-department teams, hospitality desk management, and live logistics coordinated by B.Voc HTM students.",
    details: [
      "HTM student core managed guest protocol, team scheduling, hydration stations, and closing ceremony awards.",
      "Over 180 students and faculty members participated across league fixtures and exhibition matches.",
      "Served as a practical MICE & Event Management exercise aligned with Semester 4 coursework.",
    ],
    highlightMetric: "180+ Participants",
    photos: [
      {
        src: "/assets/images/hero-campus.jpg",
        caption: "Student organizing committee coordinating schedules across the Barkachha campus.",
      },
      {
        src: "/assets/images/hospitality-training.jpg",
        caption: "Hospitality and guest-desk briefing session prior to opening fixtures.",
      },
    ],
  },
  {
    id: "ae-02",
    kind: "Event & Field Visit",
    category: "Heritage Study Tour",
    title: "Lucknow Nawabi Heritage & Hospitality Study Tour",
    date: "February 2026",
    location: "Lucknow, Uttar Pradesh",
    batch: "Batch 2023–26",
    summary:
      "Three-day academic immersion examining Awadhi architectural conservation, heritage trail guiding, and luxury hotel back-of-house operations.",
    details: [
      "Guided architectural walk covering Bara Imambara, Rumi Darwaza, and colonial-era heritage zones.",
      "Back-of-house hotel inspection focusing on front-office cashiering, CRS desk operations, and guest recovery.",
      "Compiled a 40-page visitor interpretation dossier submitted for Semester 4 evaluation.",
    ],
    highlightMetric: "3-Day Field Immersion",
    photos: [
      {
        src: "/assets/images/lucknow-heritage.jpg",
        caption: "Architectural documentation across the historic courtyard arches of Lucknow.",
      },
      {
        src: "/assets/images/hospitality-training.jpg",
        caption: "Interactive briefing on front-desk service standards and guest communication.",
      },
    ],
  },
  {
    id: "ae-03",
    kind: "Event & Field Visit",
    category: "Eco-Tourism Visit",
    title: "Sonbhadra & Vindhya Plateau Eco-Tourism Survey",
    date: "November 2025",
    location: "Sonbhadra & Mirzapur, UP",
    batch: "Batch 2024–27",
    summary:
      "Field survey mapping carrying capacity, community homestay readiness, waterfall safety signage, and responsible waste practices across the Vindhya belt.",
    details: [
      "Conducted structured visitor perception interviews across key natural viewpoints and local markets.",
      "Documented seasonal tourist footfall peaks and local artisan integration opportunities.",
      "Presented actionable eco-tourism signage recommendations to faculty mentors.",
    ],
    highlightMetric: "120 Visitor Surveys",
    photos: [
      {
        src: "/assets/images/vindhya-fieldtrip.jpg",
        caption: "Morning mist over the sandstone plateau and waterfall valley near Sonbhadra.",
      },
      {
        src: "/assets/images/hero-campus.jpg",
        caption: "Post-visit debrief session compiling survey findings on campus.",
      },
    ],
  },
  {
    id: "ae-04",
    kind: "Achievement",
    category: "Academic Competition",
    title: "National Heritage Itinerary Challenge — Finalist Team",
    date: "October 2025",
    location: "Varanasi, Uttar Pradesh",
    batch: "Batch 2023–26",
    summary:
      "Student team designed a low-carbon, 4-day Kashi–Sarnath–Vindhya experiential circuit integrating river ecology, silk craft clusters, and transparent costing sheets.",
    details: [
      "Evaluated on itinerary feasibility, unit economics, carrying capacity, and cultural sensitivity.",
      "Included full IATA/UFTAA-style routing notes and vendor contract templates.",
      "Shortlisted among the top university teams out of 48 participating institutions.",
    ],
    highlightMetric: "Top Finalist · 48 Teams",
    photos: [
      {
        src: "/assets/images/varanasi-heritage.jpg",
        caption: "Sunrise fieldwork along the Varanasi ghats for the river-heritage circuit.",
      },
      {
        src: "/assets/images/aviation-lab.jpg",
        caption: "Route mapping and costing review inside the tourism studies lab.",
      },
    ],
  },
  {
    id: "ae-05",
    kind: "Achievement",
    category: "Fellowship & Research",
    title: "Rural & Craft Tourism Documentation Fellowship",
    date: "August 2025",
    location: "Mirzapur–Varanasi Belt",
    batch: "Batch 2022–25",
    summary:
      "Two final-year scholars selected for a regional heritage documentation fellowship cataloging carpet-weaving workshops and riverine tourism livelihoods.",
    details: [
      "Produced bilingual audio-visual profiles of 14 artisan families and homestay hosts.",
      "Research findings referenced in the departmental newsletter special issue.",
      "Presented poster insights during the annual World Tourism Day colloquium.",
    ],
    highlightMetric: "2 Student Fellows",
    photos: [
      {
        src: "/assets/images/varanasi-heritage.jpg",
        caption: "Field visual documentation along historic riverfronts and craft lanes.",
      },
      {
        src: "/assets/images/lucknow-heritage.jpg",
        caption: "Comparative heritage presentation prepared for regional review.",
      },
    ],
  },
  {
    id: "ae-06",
    kind: "Event & Field Visit",
    category: "Campus Placement & Workshop",
    title: "Annual Hospitality & Aviation Readiness Workshop",
    date: "March 2026",
    location: "RGSC BHU Seminar Hall",
    batch: "Batch 2023–26 & 2024–27",
    summary:
      "Industry interaction and mock-interview clinic featuring hotel front-office managers, airline ground-operations leads, and alumni recruiters.",
    details: [
      "Hands-on grooming, GDS/CRS workflow Q&A, and situational service recovery roleplays.",
      "One-on-one CV reviews tailored to hospitality chains, airlines, and DMCs.",
      "Followed by campus drive registration for summer industrial training slots.",
    ],
    highlightMetric: "4 Industry Panels",
    photos: [
      {
        src: "/assets/images/aviation-lab.jpg",
        caption: "Students practicing airline reservation and schedule analysis scenarios.",
      },
      {
        src: "/assets/images/hospitality-training.jpg",
        caption: "Mock front-desk check-in assessment led by visiting professionals.",
      },
    ],
  },
  {
    id: "ae-07",
    kind: "Achievement",
    category: "Student Project",
    title: "Zero-Waste Campus Hospitality Protocol Pilot",
    date: "September 2025",
    location: "RGSC BHU, Barkachha",
    batch: "Batch 2024–27",
    summary:
      "Student sustainability collective piloted reusable serviceware, digital registration passes, and compostable catering workflows across three departmental events.",
    details: [
      "Reduced single-use plastic bottles and paper flyers by over 70% during departmental orientation.",
      "Documented vendor sourcing costs and guest adoption feedback for future batches.",
      "Adopted as the standard operating checklist for Tourism Society events.",
    ],
    highlightMetric: "70% Waste Reduction",
    photos: [
      {
        src: "/assets/images/hero-campus.jpg",
        caption: "Campus orientation desk operating on QR passes and zero-plastic stations.",
      },
      {
        src: "/assets/images/vindhya-fieldtrip.jpg",
        caption: "Regional eco-tourism principles translated directly into campus event ops.",
      },
    ],
  },
  {
    id: "ae-08",
    kind: "Event & Field Visit",
    category: "Heritage Walk",
    title: "Kashi Ghats Sunrise Interpretation Walk",
    date: "December 2025",
    location: "Varanasi, Uttar Pradesh",
    batch: "Batch 2025–28",
    summary:
      "First-semester orientation walk training incoming students on storytelling structure, crowd etiquette, heritage sensitivity, and visual documentation.",
    details: [
      "Covered five historic ghat stretches from Assi to Dashashwamedh with guided commentary.",
      "Students practiced drafting short destination interpretation scripts and photo captions.",
      "Featured in the Winter 2025 issue of the B.Voc HTM newsletter.",
    ],
    highlightMetric: "5 Heritage Stops",
    photos: [
      {
        src: "/assets/images/varanasi-heritage.jpg",
        caption: "Early morning light over the ghats during the Semester 1 orientation walk.",
      },
      {
        src: "/assets/images/hero-campus.jpg",
        caption: "Follow-up group critique back at the RGSC campus.",
      },
    ],
  },
];
