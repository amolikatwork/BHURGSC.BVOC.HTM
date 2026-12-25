import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  BookOpen,
  Compass,
  FileText,
  GraduationCap,
  Instagram,
  Newspaper,
  Play,
  Users,
  Youtube,
} from "lucide-react";
import { ACHIEVEMENTS_EVENTS } from "@/data/achievementsEvents";
import { SUBJECTS } from "@/data/curriculum";
import { DOCUMENTS } from "@/data/documents";
import { INSTAGRAM_POSTS, YOUTUBE_VIDEOS } from "@/data/media";
import { NEWSLETTERS } from "@/data/newsletters";
import { NOTICES } from "@/data/notices";

const METRICS = [
  {
    value: "6 Semesters",
    label: "NSQF-Aligned B.Voc",
    detail: "3-year structured program with exit options",
    icon: GraduationCap,
  },
  {
    value: "Field & Industry",
    label: "60% Practical Exposure",
    detail: "Tours across Varanasi, Lucknow & Sonbhadra",
    icon: Compass,
  },
  {
    value: "Active Alumni",
    label: "5+ Industry Sectors",
    detail: "Hotels, aviation, DMCs, events & ventures",
    icon: Award,
  },
  {
    value: "Student Society",
    label: "Peer-Led Initiatives",
    detail: "Walks, newsletter, clinics & VPL3 2026",
    icon: Users,
  },
];

export default function HomePage() {
  const featuredEvent = ACHIEVEMENTS_EVENTS[0];
  const latestNewsletter = NEWSLETTERS[0];
  const essentialDocs = DOCUMENTS.filter((d) => d.essential).slice(0, 4);
  const featuredVideo = YOUTUBE_VIDEOS[0];
  const featuredIg = INSTAGRAM_POSTS[0];
  const highlightedSubjects = SUBJECTS.filter((s) => s.featured).slice(0, 6);
  const latestNotices = NOTICES.slice(0, 3);

  return (
    <div>
      {/* Hero Section */}
      <section className="border-b border-line bg-surface">
        <div className="container-portal grid grid-cols-1 items-center gap-10 py-12 lg:grid-cols-12 lg:py-16">
          <div className="lg:col-span-6">
            <p className="inline-flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-royal">
              <span className="h-px w-7 bg-gold" aria-hidden="true" />
              Banaras Hindu University · Barkachha, Mirzapur
            </p>
            <h1 className="mt-4 font-serif text-4xl font-semibold leading-[1.12] tracking-tight text-ink sm:text-5xl">
              B.Voc in Hospitality &amp; Tourism Management
              <span className="mt-2 block text-2xl font-normal text-ink-secondary sm:text-3xl">
                — RGSC, BHU
              </span>
            </h1>
            <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-ink-secondary sm:text-base">
              An industry-focused undergraduate academic portal connecting classroom fundamentals in hospitality, aviation, and tourism law with real-world fieldwork across the Kashi–Vindhya corridor.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href="/course-overview"
                className="inline-flex items-center gap-2 rounded-sm bg-royal px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-royal-hover"
              >
                Explore Course
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/study-material"
                className="inline-flex items-center gap-2 rounded-sm border border-line-strong bg-surface px-5 py-3 text-sm font-medium text-ink transition-colors hover:border-ink hover:bg-surface-muted"
              >
                <BookOpen className="h-4 w-4 text-royal" />
                Study Material
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <figure className="overflow-hidden rounded-sm border border-line bg-surface-muted">
              <div className="relative aspect-[16/10] w-full">
                <Image
                  src="/assets/images/hero-campus.jpg"
                  alt="Students collaborating on a hospitality and tourism project at RGSC BHU campus"
                  fill
                  priority
                  className="object-cover"
                />
              </div>
              <figcaption className="flex items-center justify-between gap-4 border-t border-line bg-surface px-4 py-2.5 text-xs text-ink-muted">
                <span>Rajiv Gandhi South Campus · Barkachha, Vindhya Foothills</span>
                <span className="font-mono text-[11px] text-gold">EST. BHU RGSC</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* Quick Metrics Strip */}
      <section className="border-b border-line bg-paper">
        <div className="container-portal grid grid-cols-1 divide-y divide-line sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
          {METRICS.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.value} className="flex items-start gap-3.5 py-6 sm:px-5 lg:first:pl-0 lg:last:pr-0">
                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-sm border border-line bg-surface text-royal">
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-serif text-xl font-semibold text-ink">{item.value}</p>
                  <p className="text-xs font-semibold uppercase tracking-wider text-gold">
                    {item.label}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-ink-muted">{item.detail}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Latest Highlights Grid */}
      <section className="container-portal py-14 sm:py-16">
        <div className="flex flex-col justify-between gap-4 border-b border-line pb-5 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-royal">
              Portal Highlights
            </p>
            <h2 className="mt-1.5 font-serif text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
              Latest from Campus &amp; Cohort
            </h2>
          </div>
          <Link
            href="/newsletter#notices"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-royal hover:underline"
          >
            View all notices &amp; dispatches
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Featured Achievement / Event */}
          <article className="flex flex-col overflow-hidden rounded-sm border border-line bg-surface lg:col-span-5">
            <div className="relative aspect-[16/10] w-full bg-surface-muted">
              <Image
                src={featuredEvent.photos[0].src}
                alt={featuredEvent.title}
                fill
                className="object-cover"
              />
              <span className="absolute left-3 top-3 rounded-sm bg-ink/85 px-2.5 py-1 font-mono text-[10px] font-medium uppercase tracking-wider text-white">
                {featuredEvent.category}
              </span>
            </div>
            <div className="flex flex-1 flex-col p-5 sm:p-6">
              <p className="font-mono text-[11px] text-ink-muted">
                {featuredEvent.date} · {featuredEvent.location}
              </p>
              <h3 className="mt-2 font-serif text-xl font-semibold leading-snug text-ink">
                {featuredEvent.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary">
                {featuredEvent.summary}
              </p>
              <div className="mt-auto pt-5">
                <Link
                  href="/achievements-events"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-royal hover:underline"
                >
                  Explore Achievements &amp; Events
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </article>

          {/* Latest Newsletter Issue */}
          <article className="flex flex-col rounded-sm border border-line bg-surface p-5 sm:p-6 lg:col-span-4">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-medium uppercase tracking-wider text-gold">
                <Newspaper className="h-3.5 w-3.5" />
                Latest Newsletter
              </span>
              <span className="rounded-sm border border-line bg-surface-muted px-2 py-0.5 font-mono text-[10px] text-ink-secondary">
                {latestNewsletter.issueNumber}
              </span>
            </div>
            <h3 className="mt-3 font-serif text-xl font-semibold leading-snug text-ink">
              {latestNewsletter.title}
            </h3>
            <p className="mt-1 text-xs text-ink-muted">
              {latestNewsletter.season} · {latestNewsletter.date}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
              {latestNewsletter.coverSummary}
            </p>
            <ul className="mt-4 space-y-2 border-t border-line pt-4 text-xs text-ink-secondary">
              {latestNewsletter.highlights.map((h) => (
                <li key={h} className="flex items-start gap-2">
                  <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-royal" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
            <div className="mt-auto flex items-center gap-4 pt-5">
              <Link
                href="/newsletter"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-royal hover:underline"
              >
                Read Issue Online
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={latestNewsletter.pdfPath}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-medium text-ink-muted hover:text-ink hover:underline"
              >
                PDF ({latestNewsletter.fileSize})
              </a>
            </div>
          </article>

          {/* Necessary Documents Quick Access */}
          <div className="flex flex-col rounded-sm border border-line bg-surface p-5 sm:p-6 lg:col-span-3">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-medium uppercase tracking-wider text-royal">
                <FileText className="h-3.5 w-3.5" />
                Necessary Docs
              </span>
            </div>
            <h3 className="mt-3 font-serif text-lg font-semibold text-ink">
              Essential Student Files
            </h3>
            <ul className="mt-4 divide-y divide-line">
              {essentialDocs.map((doc) => (
                <li key={doc.id} className="py-2.5 first:pt-0">
                  <a
                    href={doc.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-start justify-between gap-2"
                  >
                    <div>
                      <p className="text-[13px] font-medium leading-snug text-ink group-hover:text-royal">
                        {doc.title}
                      </p>
                      <p className="mt-0.5 font-mono text-[10px] text-ink-muted">
                        {doc.fileType} · {doc.fileSize} · Updated {doc.lastUpdated}
                      </p>
                    </div>
                    <ArrowUpRight className="mt-0.5 h-3.5 w-3.5 shrink-0 text-ink-muted group-hover:text-royal" />
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-auto pt-4">
              <Link
                href="/documents"
                className="inline-flex w-full items-center justify-center gap-1.5 rounded-sm border border-line-strong bg-surface-muted px-3 py-2 text-xs font-medium text-ink transition-colors hover:border-royal hover:text-royal"
              >
                Open Full Repository
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>

        {/* Media Highlights Preview (YouTube + Instagram) */}
        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
          <Link
            href="/media-gallery#youtube"
            className="group flex flex-col overflow-hidden rounded-sm border border-line bg-surface transition-colors hover:border-line-strong sm:flex-row"
          >
            <div className="relative aspect-[16/10] w-full shrink-0 bg-surface-muted sm:w-52">
              <Image
                src={featuredVideo.thumbnail}
                alt={featuredVideo.title}
                fill
                className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
              />
              <span className="absolute inset-0 flex items-center justify-center bg-ink/25">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-surface/95 text-royal shadow">
                  <Play className="ml-0.5 h-4 w-4 fill-current" />
                </span>
              </span>
              <span className="absolute bottom-2 right-2 rounded-sm bg-ink/80 px-1.5 py-0.5 font-mono text-[10px] text-white">
                {featuredVideo.duration}
              </span>
            </div>
            <div className="flex flex-col justify-center p-5">
              <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-medium uppercase tracking-wider text-rose-700">
                <Youtube className="h-3.5 w-3.5" />
                YouTube Highlight · {featuredVideo.category}
              </span>
              <h3 className="mt-1.5 font-serif text-lg font-semibold leading-snug text-ink group-hover:text-royal">
                {featuredVideo.title}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-ink-secondary">
                {featuredVideo.description}
              </p>
            </div>
          </Link>

          <Link
            href="/media-gallery#instagram"
            className="group flex flex-col overflow-hidden rounded-sm border border-line bg-surface transition-colors hover:border-line-strong sm:flex-row"
          >
            <div className="relative aspect-[16/10] w-full shrink-0 bg-surface-muted sm:w-52">
              <Image
                src={featuredIg.thumbnail}
                alt={featuredIg.title}
                fill
                className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
              />
              <span className="absolute left-2 top-2 rounded-sm bg-ink/80 px-2 py-0.5 font-mono text-[10px] text-white">
                {featuredIg.type}
              </span>
            </div>
            <div className="flex flex-col justify-center p-5">
              <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-medium uppercase tracking-wider text-gold">
                <Instagram className="h-3.5 w-3.5" />
                Instagram · {featuredIg.handle}
              </span>
              <h3 className="mt-1.5 font-serif text-lg font-semibold leading-snug text-ink group-hover:text-royal">
                {featuredIg.title}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-ink-secondary">
                {featuredIg.caption}
              </p>
            </div>
          </Link>
        </div>
      </section>

      {/* Core Curriculum Snapshot */}
      <section className="border-y border-line bg-surface">
        <div className="container-portal py-14 sm:py-16">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-royal">
                Curriculum Snapshot
              </p>
              <h2 className="mt-1.5 font-serif text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
                Key Courses Across Six Semesters
              </h2>
            </div>
            <Link
              href="/course-overview"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-royal hover:underline"
            >
              Filter all Sem 1–6 subjects
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {highlightedSubjects.map((subject) => (
              <div
                key={subject.code}
                className="flex flex-col rounded-sm border border-line bg-paper p-5 transition-colors hover:border-line-strong"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-sm bg-royal-soft px-2 py-0.5 font-mono text-[11px] font-semibold text-royal">
                    {subject.code}
                  </span>
                  <span className="font-mono text-[11px] text-ink-muted">
                    Sem {subject.semester} · {subject.credits} Credits
                  </span>
                </div>
                <h3 className="mt-3 font-serif text-lg font-semibold leading-snug text-ink">
                  {subject.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-ink-secondary">
                  {subject.summary}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Active Notices + Community Links */}
      <section className="container-portal py-14 sm:py-16">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="font-serif text-2xl font-semibold text-ink">Recent Circulars</h2>
            <div className="mt-4 divide-y divide-line rounded-sm border border-line bg-surface">
              {latestNotices.map((notice) => (
                <Link
                  key={notice.id}
                  href="/newsletter#notices"
                  className="group block px-5 py-4 transition-colors hover:bg-surface-muted/60"
                >
                  <div className="flex flex-wrap items-center gap-2 text-[11px]">
                    <span className="font-mono font-semibold uppercase tracking-wide text-royal">
                      {notice.category}
                    </span>
                    <span className="text-ink-muted">·</span>
                    <span className="font-mono text-ink-muted">{notice.date}</span>
                    <span className="text-ink-muted">·</span>
                    <span className="text-ink-muted">{notice.batchScope}</span>
                  </div>
                  <p className="mt-1.5 text-sm font-medium text-ink group-hover:text-royal">
                    {notice.title}
                  </p>
                </Link>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <h2 className="font-serif text-2xl font-semibold text-ink">Connect &amp; Directory</h2>
            <div className="mt-4 grid grid-cols-1 gap-3">
              <Link
                href="/society-faculty"
                className="group flex items-center justify-between rounded-sm border border-line bg-surface p-5 transition-colors hover:border-royal"
              >
                <div>
                  <p className="font-serif text-lg font-semibold text-ink group-hover:text-royal">
                    Tourism Society &amp; Faculty
                  </p>
                  <p className="mt-1 text-xs text-ink-muted">
                    Advisors, teaching team, student core &amp; initiatives
                  </p>
                </div>
                <ArrowRight className="h-4 w-4 text-ink-muted group-hover:text-royal" />
              </Link>
              <Link
                href="/alumni-batch"
                className="group flex items-center justify-between rounded-sm border border-line bg-surface p-5 transition-colors hover:border-royal"
              >
                <div>
                  <p className="font-serif text-lg font-semibold text-ink group-hover:text-royal">
                    Alumni &amp; Batch Directory
                  </p>
                  <p className="mt-1 text-xs text-ink-muted">
                    Filter graduates across hospitality, aviation &amp; events
                  </p>
                </div>
                <ArrowRight className="h-4 w-4 text-ink-muted group-hover:text-royal" />
              </Link>
              <Link
                href="/contact"
                className="group flex items-center justify-between rounded-sm border border-line bg-surface p-5 transition-colors hover:border-royal"
              >
                <div>
                  <p className="font-serif text-lg font-semibold text-ink group-hover:text-royal">
                    Campus Office &amp; Enquiries
                  </p>
                  <p className="mt-1 text-xs text-ink-muted">
                    RGSC BHU Barkachha address, map &amp; direct contact form
                  </p>
                </div>
                <ArrowRight className="h-4 w-4 text-ink-muted group-hover:text-royal" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
