export interface NewsletterSection {
  heading: string;
  body: string;
}

export interface NewsletterIssue {
  id: string;
  issueNumber: string;
  title: string;
  date: string;
  season: string;
  coverImage: string;
  coverSummary: string;
  editorNote: string;
  highlights: string[];
  pdfPath: string;
  fileSize: string;
  sections: NewsletterSection[];
}

export const NEWSLETTERS: NewsletterIssue[] = [
  {
    id: "nl-06",
    issueNumber: "Issue 06",
    title: "The Vindhya Dispatch — Field Tours, VPL3 & Winter Readiness",
    date: "December 2026",
    season: "Vol. III · Winter Edition",
    coverImage: "/assets/images/vindhya-fieldtrip.jpg",
    coverSummary:
      "Inside the Sonbhadra eco-tourism field survey, student readiness for Odd-Semester exams, VPL3 2026 previews, and reflections from returning hospitality interns.",
    editorNote:
      "This semester reminded us that hospitality and tourism are best studied with notebooks in hand—on misty plateaus, busy reception desks, and early-morning ghats.",
    highlights: [
      "Feature essay: Mapping community homestay readiness across Sonbhadra.",
      "Exam desk: Study checklists for TH 512, TH 513, TH 521, and TH 522.",
      "Campus life: Behind-the-scenes logistics roadmap for VPL3 2026.",
    ],
    pdfPath: "/assets/newsletters/vindhya-dispatch-issue-06.pdf",
    fileSize: "1.8 MB",
    sections: [
      {
        heading: "Editorial: Learning Beyond Lecture Walls",
        body: "Across the odd semester, students from every batch stepped outside classrooms to verify tourism concepts against live visitor realities. From analyzing carrying capacity near waterfall viewpoints in Sonbhadra to reviewing front-office folios in lab sessions, the cohort deepened both analytical rigor and service empathy.",
      },
      {
        heading: "Field Report: Vindhya Plateau Eco-Tourism Survey",
        body: "Working in teams of five, Semester 4 scholars collected 120 structured visitor responses addressing trail signage, waste disposal, parking capacity, and local food stall hygiene. The compiled recommendations emphasize low-impact wooden directional boards and community-run shuttle guides during peak monsoon weekends.",
      },
      {
        heading: "Looking Ahead: Exams & Winter Internships",
        body: "As examination dates approach, students are encouraged to cross-verify subject codes on their portal slips and download the latest PYQs and reference sheets from the Study Material repository. Best wishes to Batch 2024–27 heading out for winter industry exposure.",
      },
    ],
  },
  {
    id: "nl-05",
    issueNumber: "Issue 05",
    title: "The Vindhya Dispatch — Heritage Circuits & Aviation Focus",
    date: "April 2026",
    season: "Vol. III · Spring Edition",
    coverImage: "/assets/images/lucknow-heritage.jpg",
    coverSummary:
      "Recapping the Lucknow Nawabi Heritage tour, highlights from the IATA fare construction workshop, and alumni insights on landing first roles in aviation and luxury hotels.",
    editorNote:
      "Our spring edition celebrates precision—whether in constructing multi-sector airline fares or documenting century-old sandstone arches in Lucknow.",
    highlights: [
      "Photo essay: Three days through Bara Imambara, Rumi Darwaza & old markets.",
      "Career spotlight: Alumni transition stories from campus labs to front office desks.",
      "Skill guide: Five common mistakes students avoid during fare calculations.",
    ],
    pdfPath: "/assets/newsletters/vindhya-dispatch-issue-05.pdf",
    fileSize: "2.2 MB",
    sections: [
      {
        heading: "Lucknow Immersion Highlights",
        body: "Thirty-eight students accompanied by faculty mentors explored heritage management strategies in Lucknow, comparing conservation footfall protocols with hotel concierge recommendations. Students also inspected back-of-house housekeeping and CRS reservation desks at partner properties.",
      },
      {
        heading: "Aviation Readiness Studio",
        body: "With TH 411 gaining strong placement traction, the Tourism Society hosted two weekend problem-solving sprints covering TPM/MPM mileage lookups, neutral units of construction (NUC), and global city-pair decoding.",
      },
    ],
  },
  {
    id: "nl-04",
    issueNumber: "Issue 04",
    title: "The Vindhya Dispatch — Kashi Riverfront & Sustainability",
    date: "November 2025",
    season: "Vol. II · Autumn Edition",
    coverImage: "/assets/images/varanasi-heritage.jpg",
    coverSummary:
      "Documenting the Semester 1 sunrise heritage walk along Varanasi ghats, the zero-waste event protocol pilot, and national heritage itinerary competition reflections.",
    editorNote:
      "Responsible tourism begins with careful observation and small operational habits we practice right on campus.",
    highlights: [
      "Cover story: Sunrise interpretation notes from Assi to Dashashwamedh Ghat.",
      "Sustainability log: How departmental events reduced single-use waste by 70%.",
      "Achievement note: Celebrating our finalist team at the National Itinerary Challenge.",
    ],
    pdfPath: "/assets/newsletters/vindhya-dispatch-issue-04.pdf",
    fileSize: "1.6 MB",
    sections: [
      {
        heading: "Riverfront Storytelling",
        body: "First-semester students experienced their maiden field briefing before dawn, learning how pacing, voice modulation, and historical accuracy turn a crowded ghat walk into a thoughtful cultural experience.",
      },
      {
        heading: "Zero-Waste Campus Checklist",
        body: "From QR-based registration passes to reusable serving pitchers, Batch 2024–27 piloted an operational template now adopted across all Tourism Society gatherings.",
      },
    ],
  },
];
