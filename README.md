# B.Voc in Hospitality & Tourism Management — RGSC, BHU Academic Portal

Modern, fast, responsive multi-page academic portal built with **Next.js (App Router)**, **Tailwind CSS v4**, and **Lucide Icons**.

## Pages Included
1. **Home (`/`)** — Hero, quick metrics strip, featured event/achievement, latest newsletter issue, essential documents, media previews, curriculum snapshot, and recent circulars.
2. **Course Overview (`/course-overview`)** — 3-year / 6-semester structure, NSQF exit options, 60/40 skill vs. theory split, interactive Semester 1–6 subject tabs, and career paths.
3. **Study Material (`/study-material`)** — Tabbed archive (**PYQs**, **Lecture Notes**, **Reference Guides**) with search, Semester / Year / Subject Code filters, inline PDF preview modal, and Drive links.
4. **Achievements & Events (`/achievements-events`)** — Filterable showcase separating Student & Batch Achievements from Events & Field Visits (including VPL3 2026, Lucknow, Sonbhadra, Varanasi) with detail modal & photo switcher.
5. **Media Gallery (`/media-gallery`)** — Filterable destination photo archive with lightbox, YouTube embeds (`youtube-nocookie.com`) with modal playback, and Instagram cards supporting official embeds with safe fallbacks.
6. **Newsletter & Notices (`/newsletter`)** — Publication archive (*The Vindhya Dispatch*) with web reader modal, PDF downloads, lightweight subscription box, and full `#notices` board linked from the top announcement ticker.
7. **Tourism Society & Faculty (`/society-faculty`)** — Faculty advisors, teaching team, student core committee, and active society initiatives.
8. **Alumni & Batch (`/alumni-batch`)** — Batch pills, search, sector filter, and graduate cards with LinkedIn links.
9. **Necessary Documents (`/documents`)** — Official repository for Syllabus PDF, Academic Calendar, Internship/NOC Formats, Bonafide/ID Guidelines, Field Trip Consent Forms, and Fee/Exam Checklists.
10. **Contact (`/contact`)** — RGSC BHU campus address, office hours, social links, embedded Google Map, and Web3Forms / Formspree-ready contact form.

## Customizing Content (`/data/`)
All structured data is centralized in root `/data/` TypeScript modules so you never need to edit UI components:
- `data/site.ts` — Campus info, email, phone, social URLs, Google Map URL, and Web3Forms/Formspree credentials.
- `data/notices.ts` — Top ticker & `#notices` board announcements.
- `data/curriculum.ts` — Program overview, career paths, and Semester 1–6 subjects.
- `data/studyMaterial.ts` — PYQs, lecture notes, reference guides, PDF paths & Drive links.
- `data/achievementsEvents.ts` — Achievements, events, field visits & photo captions.
- `data/media.ts` — Gallery images, YouTube video IDs, and Instagram post URLs.
- `data/newsletters.ts` — Newsletter issues, editorial notes, article sections & PDFs.
- `data/facultySociety.ts` — Faculty profiles, student core roles & society initiatives.
- `data/alumni.ts` — Alumni directory records.
- `data/documents.ts` — Necessary documents metadata & PDF/Drive links.

## Replacing Sample PDFs & Photos
- Study Material PDFs: `public/assets/study-material/`
- Newsletter PDFs: `public/assets/newsletters/`
- Official Documents PDFs: `public/assets/documents/`
- Editorial Photographs: `public/assets/images/`

## Local Development & Build
```bash
npm install
npm run dev
npm run build
npm run start
```
