export interface SubjectItem {
  code: string;
  title: string;
  semester: 1 | 2 | 3 | 4 | 5 | 6;
  credits: number;
  type: "Theory" | "Skill / Practical" | "Core + Lab" | "Project / Internship";
  summary: string;
  topics: string[];
  featured?: boolean;
}

export interface CareerPath {
  title: string;
  description: string;
  roles: string[];
}

export const PROGRAM_OVERVIEW = {
  duration: "3 Years (6 Semesters)",
  degree: "Bachelor of Vocation (B.Voc) — NSQF Aligned",
  exitOptions: [
    { level: "Year 1 (Sem 1–2)", award: "Diploma in Hospitality & Tourism", credits: "60 Credits" },
    { level: "Year 2 (Sem 3–4)", award: "Advanced Diploma", credits: "120 Credits" },
    { level: "Year 3 (Sem 5–6)", award: "B.Voc Degree (HTM)", credits: "180 Credits" },
  ],
  skillTheorySplit: [
    { label: "Skill & Practical Component", percentage: 60, note: "Labs, GDS/PMS training, field visits, industry internships, and live event operations." },
    { label: "General & Theory Component", percentage: 40, note: "Management fundamentals, tourism law, finance, sustainability, communication, and research." },
  ],
  highlights: [
    "UGC / NSQF aligned vocational curriculum balancing classroom theory with hands-on service labs.",
    "Structured academic tours across Varanasi, Mirzapur–Sonbhadra, Lucknow, and heritage circuits.",
    "Dedicated exposure to airline fare construction, hotel PMS/GDS workflows, and front-office cashiering.",
    "Active mentorship connecting current cohorts with hospitality, aviation, and travel alumni.",
  ],
};

export const CAREER_PATHS: CareerPath[] = [
  {
    title: "Hotels & Resorts",
    description: "Front office, rooms division, food & beverage operations, revenue, and guest relations across luxury and boutique chains.",
    roles: ["Front Office Executive", "Guest Relations Associate", "Revenue & Reservations Analyst", "F&B Operations Trainee"],
  },
  {
    title: "Airlines & Aviation",
    description: "Passenger handling, fare construction, reservation systems, airport operations, and inflight hospitality services.",
    roles: ["Reservation & Ticketing Officer", "Ground Services Executive", "Airport Duty Coordinator", "Cabin Crew Associate"],
  },
  {
    title: "Tour Operations & DMCs",
    description: "Itinerary engineering, inbound/outbound travel planning, heritage guiding, and destination marketing management.",
    roles: ["Tour Executive", "Itinerary Specialist", "Destination Operations Manager", "Heritage & Eco-Tourism Coordinator"],
  },
  {
    title: "Events & MICE",
    description: "Planning academic summits, destination weddings, cultural festivals, exhibitions, and corporate conferences.",
    roles: ["MICE Coordinator", "Event Operations Executive", "Hospitality Desk Lead", "Protocol & Logistics Planner"],
  },
  {
    title: "Entrepreneurship",
    description: "Launching homestays, experiential travel collectives, eco-lodges, craft-tourism ventures, and digital travel consultancies.",
    roles: ["Boutique Stay Founder", "Travel Consultancy Owner", "Experiential Curator", "Food & Heritage Venture Lead"],
  },
];

// Note: Sample semester mapping and credits are structured for immediate portal use.
// Verify exact subject codes/credits against your official RGSC BHU syllabus PDF in /data/documents.ts.
export const SUBJECTS: SubjectItem[] = [
  // Semester 1
  {
    code: "TH 111",
    title: "Fundamentals of Hospitality & Tourism",
    semester: 1,
    credits: 4,
    type: "Theory",
    summary: "Overview of global and Indian tourism systems, hospitality sectors, destination lifecycle, and service ethos.",
    topics: ["Tourism typology", "Hospitality ecosystem", "Push-pull motivators", "Indian circuits"],
  },
  {
    code: "TH 112",
    title: "Front Office Operations I",
    semester: 1,
    credits: 4,
    type: "Core + Lab",
    summary: "Hotel classification, guest cycle stages, reception etiquette, check-in/out workflows, and lobby communication.",
    topics: ["Guest cycle", "Room categories & tariffs", "Registration records", "Guest handling"],
  },
  {
    code: "TH 113",
    title: "Food & Beverage Service Foundations",
    semester: 1,
    credits: 4,
    type: "Skill / Practical",
    summary: "Service standards, restaurant layouts, equipment handling, menu terminology, and dining hygiene protocols.",
    topics: ["Table settings", "Menu planning", "Service styles", "Food safety basics"],
  },
  {
    code: "TH 114",
    title: "Tourism Geography of India",
    semester: 1,
    credits: 4,
    type: "Theory",
    summary: "Spatial study of India's heritage, pilgrimage, mountain, coastal, and eco-tourism zones with focus on Uttar Pradesh.",
    topics: ["UNESCO sites", "Buddhist & Ganga circuit", "Vindhya belt", "Time zones"],
  },

  // Semester 2
  {
    code: "TH 221",
    title: "Accommodation Operations & Housekeeping",
    semester: 2,
    credits: 4,
    type: "Core + Lab",
    summary: "Room readiness standards, linen inventory, sustainability practices in housekeeping, and safety compliance.",
    topics: ["Room inspection", "Eco-friendly operations", "Inventory control", "Lost & found"],
  },
  {
    code: "TH 222",
    title: "Cashiering",
    semester: 2,
    credits: 4,
    type: "Skill / Practical",
    featured: true,
    summary: "Front-office cashiering controls, guest folio management, night auditing basics, foreign exchange handling, and settlement procedures.",
    topics: ["Guest folios & ledgers", "Cash & card settlement", "Night audit fundamentals", "Forex & vouchers"],
  },
  {
    code: "TH 223",
    title: "Communication & Soft Skills for Hospitality",
    semester: 2,
    credits: 4,
    type: "Skill / Practical",
    summary: "Professional verbal etiquette, business correspondence, active listening, grooming standards, and cross-cultural guest interaction.",
    topics: ["Telephone etiquette", "Intercultural sensitivity", "Complaint recovery", "Presentation skills"],
  },
  {
    code: "TH 224",
    title: "Field Study & Heritage Documentation I",
    semester: 2,
    credits: 4,
    type: "Project / Internship",
    summary: "Supervised local heritage walk, visitor observation report, and field documentation around Varanasi and Mirzapur.",
    topics: ["Field survey design", "Photo-documentation", "Site briefing", "Report presentation"],
  },

  // Semester 3
  {
    code: "TH 311",
    title: "Finance and Tourism Management",
    semester: 3,
    credits: 4,
    type: "Theory",
    featured: true,
    summary: "Financial planning, budgeting, cost-volume-profit analysis, working capital, and tourism investment evaluation for hospitality enterprises.",
    topics: ["Hospitality accounting", "Budgeting & variance", "Pricing & yield", "Project appraisal"],
  },
  {
    code: "TH 312",
    title: "Travel Agency & Tour Operations",
    semester: 3,
    credits: 4,
    type: "Core + Lab",
    summary: "Tour costing, vendor contracting, itinerary drafting, documentation (passport, visa, insurance), and client servicing.",
    topics: ["Tour costing sheets", "Inbound/outbound ops", "Travel documentation", "Vendor contracts"],
  },
  {
    code: "TH 313",
    title: "Hospitality Marketing & Branding",
    semester: 3,
    credits: 4,
    type: "Theory",
    summary: "Service marketing mix, destination positioning, OTA distribution, content storytelling, and reputation management.",
    topics: ["7Ps of services", "Destination branding", "Digital channels", "Review management"],
  },
  {
    code: "TH 314",
    title: "Sustainable & Eco-Tourism Practices",
    semester: 3,
    credits: 4,
    type: "Theory",
    summary: "Carrying capacity, community-based tourism, responsible wildlife travel, and environmental impact frameworks.",
    topics: ["Carrying capacity", "Community homestays", "Carbon footprint", "SDG alignment"],
  },

  // Semester 4
  {
    code: "TH 411",
    title: "IATA & UFTAA Airline Fare Construction",
    semester: 4,
    credits: 5,
    type: "Skill / Practical",
    featured: true,
    summary: "Global airline geography, IATA city/airport codes, NUC/TPM/MPM fare rules, mileage calculations, and multi-sector ticketing principles.",
    topics: ["TC1/TC2/TC3 areas", "Airport & airline codes", "NUC & ROE conversion", "One-way & round-trip fares"],
  },
  {
    code: "TH 412",
    title: "Hospitality IT Systems",
    semester: 4,
    credits: 4,
    type: "Core + Lab",
    featured: true,
    summary: "Property Management Systems (PMS), POS terminals, channel managers, GDS ecosystems, data security, and digital guest experience tools.",
    topics: ["PMS modules", "POS integration", "Channel managers", "Data privacy & backups"],
  },
  {
    code: "TH 413",
    title: "MICE & Event Management",
    semester: 4,
    credits: 4,
    type: "Skill / Practical",
    summary: "End-to-end execution of meetings, incentives, conferences, exhibitions, and campus cultural/sports tournaments.",
    topics: ["Event budgeting", "Venue & stage logistics", "Sponsor decks", "Risk checklists"],
  },
  {
    code: "TH 414",
    title: "Industry Exposure & Field Tour Report",
    semester: 4,
    credits: 5,
    type: "Project / Internship",
    summary: "Multi-day regional study tour and supervised operational training report evaluated through viva-voce presentation.",
    topics: ["Site audits", "Supervisor logbook", "Case analysis", "Panel viva"],
  },

  // Semester 5
  {
    code: "TH 512",
    title: "Team Building",
    semester: 5,
    credits: 4,
    type: "Skill / Practical",
    featured: true,
    summary: "Leadership dynamics, group decision-making, conflict resolution, hospitality shift coordination, and experiential team exercises.",
    topics: ["Tuckman team stages", "Delegation & trust", "Conflict mediation", "Cross-department drills"],
  },
  {
    code: "TH 513",
    title: "Ethical, Legal & Regulatory Framework for Tourism",
    semester: 5,
    credits: 4,
    type: "Theory",
    featured: true,
    summary: "Tourism legislation, consumer protection, licensing, labor laws, heritage conservation norms, and ethical business governance.",
    topics: ["Consumer & contract law", "Hotel licensing norms", "Heritage & forest acts", "Ethical codes (UNWTO)"],
  },
  {
    code: "TH 521",
    title: "Hotel Reservation Systems",
    semester: 5,
    credits: 4,
    type: "Core + Lab",
    featured: true,
    summary: "Central Reservation Systems (CRS), GDS booking workflows, OTA inventory parity, overbooking policy, and reservation KPIs.",
    topics: ["CRS & GDS workflows", "Guaranteed bookings", "Rate parity & yield", "Group reservations"],
  },
  {
    code: "TH 522",
    title: "Customer Relationship Management",
    semester: 5,
    credits: 4,
    type: "Theory",
    featured: true,
    summary: "Guest lifecycle analytics, loyalty program architecture, personalization workflows, CRM software practices, and service recovery.",
    topics: ["CLV & segmentation", "Loyalty programs", "Feedback loops", "Service recovery models"],
  },

  // Semester 6
  {
    code: "TH 611",
    title: "Tourism Entrepreneurship & Venture Planning",
    semester: 6,
    credits: 4,
    type: "Theory",
    summary: "Opportunity discovery, business model canvas, startup compliance, digital distribution, and financial feasibility for travel ventures.",
    topics: ["Business model canvas", "MSME & tourism grants", "Pitch preparation", "Unit economics"],
  },
  {
    code: "TH 612",
    title: "Revenue Management & Hospitality Analytics",
    semester: 6,
    credits: 4,
    type: "Core + Lab",
    summary: "RevPAR, ADR, occupancy forecasting, competitive benchmarking, and spreadsheet dashboards for decision support.",
    topics: ["ADR / RevPAR / GOPPAR", "Demand forecasting", "Pricing fences", "Dashboard reporting"],
  },
  {
    code: "TH 613",
    title: "Industrial Training & Major Internship",
    semester: 6,
    credits: 8,
    type: "Project / Internship",
    summary: "Structured hands-on placement in partnered hotels, aviation hubs, travel agencies, or event firms with faculty supervision.",
    topics: ["Operational rotation", "Weekly logs", "Industry appraisal", "Final viva"],
  },
  {
    code: "TH 614",
    title: "Dissertation / Applied Tourism Project",
    semester: 6,
    credits: 4,
    type: "Project / Internship",
    summary: "Original applied research addressing a destination, hospitality operation, visitor behavior, or heritage sustainability problem.",
    topics: ["Literature review", "Survey methodology", "Data interpretation", "Academic defense"],
  },
];
