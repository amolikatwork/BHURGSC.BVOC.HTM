export interface GalleryPhoto {
  id: string;
  title: string;
  destination: "Varanasi" | "Sonbhadra & Mirzapur" | "Lucknow" | "RGSC Campus";
  tripType: "Heritage Walk" | "Eco-Tourism" | "Industry Visit" | "Campus Lab";
  batch: "2025–28" | "2024–27" | "2023–26" | "2022–25";
  date: string;
  src: string;
  caption: string;
}

export type VideoCategory = "Vlogs" | "Documentaries" | "Event Recaps" | "Talks";

export interface YouTubeVideo {
  id: string;
  youtubeId: string; // Replace with real 11-character YouTube video IDs
  category: VideoCategory;
  title: string;
  duration: string;
  date: string;
  description: string;
  thumbnail: string;
}

export interface InstagramPost {
  id: string;
  permalink: string; // Replace with real Instagram post or reel URLs
  handle: string;
  type: "Reel" | "Carousel" | "Post";
  title: string;
  caption: string;
  date: string;
  thumbnail: string;
  // Set to true only when using live, public Instagram post URLs.
  enableEmbed?: boolean;
}

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: "gp-01",
    title: "Sunrise over Varanasi Ghats",
    destination: "Varanasi",
    tripType: "Heritage Walk",
    batch: "2025–28",
    date: "Dec 2025",
    src: "/assets/images/varanasi-heritage.jpg",
    caption: "First-semester heritage interpretation walk studying riverfront visitor flows and sunrise boat operations.",
  },
  {
    id: "gp-02",
    title: "Vindhya Waterfall Plateau Survey",
    destination: "Sonbhadra & Mirzapur",
    tripType: "Eco-Tourism",
    batch: "2024–27",
    date: "Nov 2025",
    src: "/assets/images/vindhya-fieldtrip.jpg",
    caption: "Carrying capacity and trail signage documentation across the lush sandstone valley of Sonbhadra.",
  },
  {
    id: "gp-03",
    title: "Nawabi Arches & Courtyard Gardens",
    destination: "Lucknow",
    tripType: "Heritage Walk",
    batch: "2023–26",
    date: "Feb 2026",
    src: "/assets/images/lucknow-heritage.jpg",
    caption: "Architectural conservation study tour exploring Awadhi heritage trails in old Lucknow.",
  },
  {
    id: "gp-04",
    title: "Front-Office Guest Cycle Lab",
    destination: "RGSC Campus",
    tripType: "Industry Visit",
    batch: "2024–27",
    date: "Jan 2026",
    src: "/assets/images/hospitality-training.jpg",
    caption: "Role-play assessment covering reception etiquette, check-in scripts, and guest service recovery.",
  },
  {
    id: "gp-05",
    title: "Aviation & Route Planning Studio",
    destination: "RGSC Campus",
    tripType: "Campus Lab",
    batch: "2023–26",
    date: "Mar 2026",
    src: "/assets/images/aviation-lab.jpg",
    caption: "Semester 4 students mapping IATA global traffic conference areas and multi-sector airline fares.",
  },
  {
    id: "gp-06",
    title: "RGSC Barkachha Courtyard Dialogue",
    destination: "RGSC Campus",
    tripType: "Campus Lab",
    batch: "2025–28",
    date: "Oct 2025",
    src: "/assets/images/hero-campus.jpg",
    caption: "Afternoon peer review of field survey questionnaires in the sunlit campus veranda.",
  },
];

// Replace `youtubeId` values with official RGSC BHU HTM YouTube video IDs.
export const YOUTUBE_VIDEOS: YouTubeVideo[] = [
  {
    id: "yt-01",
    youtubeId: "ysz5S6PUM-U",
    category: "Vlogs",
    title: "Lucknow Study Tour 2026 — Behind the Scenes",
    duration: "08:24",
    date: "Mar 2026",
    description: "Three days of heritage walks, back-of-house hotel briefings, and student reflections captured by Batch 2023–26.",
    thumbnail: "/assets/images/lucknow-heritage.jpg",
  },
  {
    id: "yt-02",
    youtubeId: "jNQXAC9IVRw",
    category: "Documentaries",
    title: "Ghats of Kashi: Living Heritage & Responsible Tourism",
    duration: "12:10",
    date: "Jan 2026",
    description: "Short student documentary highlighting boatmen livelihoods, sunrise heritage rhythms, and sustainable visitor etiquette.",
    thumbnail: "/assets/images/varanasi-heritage.jpg",
  },
  {
    id: "yt-03",
    youtubeId: "aqz-KE-bpKQ",
    category: "Event Recaps",
    title: "VPL3 2026 Highlights & Hospitality Desk Recap",
    duration: "04:52",
    date: "Feb 2026",
    description: "Energy from the ground, live event logistics, and student-led coordination across RGSC Barkachha.",
    thumbnail: "/assets/images/hero-campus.jpg",
  },
  {
    id: "yt-04",
    youtubeId: "ScMzIvxBSi4",
    category: "Talks",
    title: "Inside Modern Hotel Reservation Systems & Yield Basics",
    duration: "18:35",
    date: "Nov 2025",
    description: "Recorded guest session covering CRS ecosystems, OTA parity, and career readiness for front-office roles.",
    thumbnail: "/assets/images/aviation-lab.jpg",
  },
];

// Official Instagram URLs can be embedded automatically by toggling `enableEmbed: true`.
// Clean fallback cards always render gracefully if Instagram scripts are blocked or unavailable.
export const INSTAGRAM_POSTS: InstagramPost[] = [
  {
    id: "ig-01",
    permalink: "https://www.instagram.com/bvochtm.rgscbhu/",
    handle: "@bvochtm.rgscbhu",
    type: "Reel",
    title: "Dawn at the Ghats · Field Walk",
    caption: "Semester 1 scholars tracing sunrise heritage stories from Assi to Dashashwamedh.",
    date: "Dec 2025",
    thumbnail: "/assets/images/varanasi-heritage.jpg",
    enableEmbed: false,
  },
  {
    id: "ig-02",
    permalink: "https://www.instagram.com/bvochtm.rgscbhu/",
    handle: "@bvochtm.rgscbhu",
    type: "Carousel",
    title: "Sonbhadra Field Survey Frames",
    caption: "Waterfalls, plateau geology, and community-led eco-tourism dialogues across the Vindhya belt.",
    date: "Nov 2025",
    thumbnail: "/assets/images/vindhya-fieldtrip.jpg",
    enableEmbed: false,
  },
  {
    id: "ig-03",
    permalink: "https://www.instagram.com/bvochtm.rgscbhu/",
    handle: "@bvochtm.rgscbhu",
    type: "Post",
    title: "Front-Office Mock Assessment",
    caption: "Sharpening check-in poise, cashiering accuracy, and guest empathy before winter internships.",
    date: "Jan 2026",
    thumbnail: "/assets/images/hospitality-training.jpg",
    enableEmbed: false,
  },
  {
    id: "ig-04",
    permalink: "https://www.instagram.com/bvochtm.rgscbhu/",
    handle: "@bvochtm.rgscbhu",
    type: "Carousel",
    title: "Lucknow Architecture Notes",
    caption: "Symmetry, sandstone craft, and curated visitor circuits documented during our spring tour.",
    date: "Feb 2026",
    thumbnail: "/assets/images/lucknow-heritage.jpg",
    enableEmbed: false,
  },
];
