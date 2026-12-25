export interface NavItem {
  label: string;
  href: string;
  description?: string;
}

export interface NavGroup {
  label: string;
  items: NavItem[];
}

export const SITE_CONFIG = {
  shortName: "B.Voc HTM",
  programName: "B.Voc in Hospitality and Tourism Management",
  campusName: "Rajiv Gandhi South Campus (RGSC)",
  universityName: "Banaras Hindu University (BHU)",
  departmentName: "Department of Tourism & Hospitality Management (Vocational)",
  locationShort: "Barkachha, Mirzapur · Varanasi Region, UP",
  address: {
    line1: "B.Voc Hospitality & Tourism Management",
    line2: "Rajiv Gandhi South Campus (RGSC), Banaras Hindu University",
    line3: "Barkachha, Mirzapur – 231001, Uttar Pradesh, India",
  },
  email: "bvoc.htm.rgsc@bhu.ac.in",
  phone: "+91 5442 292 000 (Campus Office)",
  officeHours: "Monday – Friday, 9:30 AM – 5:00 PM IST (Excluding University Holidays)",
  social: {
    instagram: "https://www.instagram.com/bvochtm.rgscbhu/",
    instagramHandle: "@bvochtm.rgscbhu",
    youtube: "https://www.youtube.com/@bvochtm-rgscbhu",
    youtubeHandle: "@bvochtm-rgscbhu",
    linkedin: "https://www.linkedin.com/school/banaras-hindu-university/",
    universitySite: "https://www.bhu.ac.in/rgsc/",
  },
  // Replace with your live Web3Forms access key or Formspree endpoint URL.
  // Supported providers: "web3forms" | "formspree"
  contactForm: {
    provider: "web3forms" as "web3forms" | "formspree",
    web3formsEndpoint: "https://api.web3forms.com/submit",
    web3formsAccessKey: "YOUR_WEB3FORMS_ACCESS_KEY",
    formspreeEndpoint: "https://formspree.io/f/YOUR_FORM_ID",
  },
  // Embedded Google Map for Rajiv Gandhi South Campus, BHU (Barkachha, Mirzapur)
  mapEmbedUrl:
    "https://maps.google.com/maps?q=25.06706,82.48985&hl=en&z=14&output=embed",
  mapDirectionsUrl:
    "https://www.google.com/maps/search/?api=1&query=25.06706,82.48985",
};

export const PRIMARY_NAV: Array<NavItem | NavGroup> = [
  { label: "Home", href: "/" },
  { label: "Course", href: "/course-overview" },
  { label: "Study Material", href: "/study-material" },
  { label: "Events", href: "/achievements-events" },
  { label: "Gallery", href: "/media-gallery" },
  { label: "Newsletter", href: "/newsletter" },
  {
    label: "Community",
    items: [
      {
        label: "Society & Faculty",
        href: "/society-faculty",
        description: "Teaching team, faculty advisors & student core",
      },
      {
        label: "Alumni & Batch",
        href: "/alumni-batch",
        description: "Batch directory, placements & industry network",
      },
    ],
  },
  { label: "Documents", href: "/documents" },
  { label: "Contact", href: "/contact" },
];

export const ALL_ROUTES: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Course Overview", href: "/course-overview" },
  { label: "Study Material", href: "/study-material" },
  { label: "Achievements & Events", href: "/achievements-events" },
  { label: "Media Gallery", href: "/media-gallery" },
  { label: "Newsletter & Notices", href: "/newsletter" },
  { label: "Tourism Society & Faculty", href: "/society-faculty" },
  { label: "Alumni & Batch", href: "/alumni-batch" },
  { label: "Necessary Documents", href: "/documents" },
  { label: "Contact", href: "/contact" },
];
