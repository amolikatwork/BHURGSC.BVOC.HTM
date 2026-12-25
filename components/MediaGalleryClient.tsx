"use client";

import Image from "next/image";
import {
  Camera,
  ExternalLink,
  Instagram,
  Play,
  RotateCcw,
  Youtube,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { Modal } from "@/components/Modal";
import {
  GALLERY_PHOTOS,
  INSTAGRAM_POSTS,
  YOUTUBE_VIDEOS,
  type GalleryPhoto,
  type VideoCategory,
  type YouTubeVideo,
} from "@/data/media";
import { SITE_CONFIG } from "@/data/site";

const VIDEO_CATEGORIES: Array<"All" | VideoCategory> = [
  "All",
  "Vlogs",
  "Documentaries",
  "Event Recaps",
  "Talks",
];

export function MediaGalleryClient() {
  const [destination, setDestination] = useState("All");
  const [tripType, setTripType] = useState("All");
  const [batch, setBatch] = useState("All");
  const [lightboxPhoto, setLightboxPhoto] = useState<GalleryPhoto | null>(null);

  const [videoCategory, setVideoCategory] = useState<"All" | VideoCategory>("All");
  const [activeVideo, setActiveVideo] = useState<YouTubeVideo | null>(null);

  const hasLiveIgEmbeds = INSTAGRAM_POSTS.some((p) => p.enableEmbed);

  useEffect(() => {
    if (!hasLiveIgEmbeds) return;
    const scriptId = "instagram-embed-script";
    if (!document.getElementById(scriptId)) {
      const script = document.createElement("script");
      script.id = scriptId;
      script.src = "https://www.instagram.com/embed.js";
      script.async = true;
      document.body.appendChild(script);
    } else {
      const win = window as unknown as {
        instgrm?: { Embeds?: { process?: () => void } };
      };
      win.instgrm?.Embeds?.process?.();
    }
  }, [hasLiveIgEmbeds]);

  const destinations = useMemo(
    () => ["All", ...Array.from(new Set(GALLERY_PHOTOS.map((p) => p.destination)))],
    []
  );
  const tripTypes = useMemo(
    () => ["All", ...Array.from(new Set(GALLERY_PHOTOS.map((p) => p.tripType)))],
    []
  );
  const batches = useMemo(
    () => ["All", ...Array.from(new Set(GALLERY_PHOTOS.map((p) => p.batch)))],
    []
  );

  const filteredPhotos = useMemo(
    () =>
      GALLERY_PHOTOS.filter((photo) => {
        if (destination !== "All" && photo.destination !== destination) return false;
        if (tripType !== "All" && photo.tripType !== tripType) return false;
        if (batch !== "All" && photo.batch !== batch) return false;
        return true;
      }),
    [destination, tripType, batch]
  );

  const filteredVideos = useMemo(
    () =>
      YOUTUBE_VIDEOS.filter((v) =>
        videoCategory === "All" ? true : v.category === videoCategory
      ),
    [videoCategory]
  );

  const hasPhotoFilter = destination !== "All" || tripType !== "All" || batch !== "All";

  return (
    <div className="container-portal space-y-16 py-12">
      {/* 1. Destination & Student Photo Showcase */}
      <section id="photos" className="scroll-mt-24">
        <div className="flex flex-col justify-between gap-4 border-b border-line pb-5 sm:flex-row sm:items-end">
          <div>
            <p className="inline-flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-royal">
              <Camera className="h-3.5 w-3.5" />
              Destination &amp; Student Showcase
            </p>
            <h2 className="mt-1.5 font-serif text-2xl font-semibold text-ink sm:text-3xl">
              Field Study Photo Archive
            </h2>
          </div>
          <span className="font-mono text-xs text-ink-muted">
            {filteredPhotos.length} photograph{filteredPhotos.length === 1 ? "" : "s"}
          </span>
        </div>

        {/* Filters */}
        <div className="mt-5 flex flex-wrap items-center gap-3">
          <select
            aria-label="Filter by destination"
            value={destination}
            onChange={(e) => setDestination(e.target.value)}
            className="rounded-sm border border-line bg-surface px-3 py-2 text-sm text-ink focus:border-royal focus:outline-none"
          >
            {destinations.map((d) => (
              <option key={d} value={d}>
                {d === "All" ? "All Destinations" : d}
              </option>
            ))}
          </select>

          <select
            aria-label="Filter by trip type"
            value={tripType}
            onChange={(e) => setTripType(e.target.value)}
            className="rounded-sm border border-line bg-surface px-3 py-2 text-sm text-ink focus:border-royal focus:outline-none"
          >
            {tripTypes.map((t) => (
              <option key={t} value={t}>
                {t === "All" ? "All Trip Types" : t}
              </option>
            ))}
          </select>

          <select
            aria-label="Filter by batch"
            value={batch}
            onChange={(e) => setBatch(e.target.value)}
            className="rounded-sm border border-line bg-surface px-3 py-2 text-sm text-ink focus:border-royal focus:outline-none"
          >
            {batches.map((b) => (
              <option key={b} value={b}>
                {b === "All" ? "All Batches" : `Batch ${b}`}
              </option>
            ))}
          </select>

          {hasPhotoFilter && (
            <button
              type="button"
              onClick={() => {
                setDestination("All");
                setTripType("All");
                setBatch("All");
              }}
              className="inline-flex items-center gap-1.5 rounded-sm border border-line bg-surface-muted px-3 py-2 text-xs font-medium text-ink-secondary hover:text-ink"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset
            </button>
          )}
        </div>

        {/* Grid */}
        {filteredPhotos.length > 0 ? (
          <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filteredPhotos.map((photo) => (
              <figure
                key={photo.id}
                onClick={() => setLightboxPhoto(photo)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setLightboxPhoto(photo);
                  }
                }}
                tabIndex={0}
                role="button"
                className="group cursor-pointer overflow-hidden rounded-sm border border-line bg-surface transition-colors hover:border-royal"
              >
                <div className="relative aspect-[3/2] w-full overflow-hidden bg-surface-muted">
                  <Image
                    src={photo.src}
                    alt={photo.title}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                  />
                  <span className="absolute left-3 top-3 rounded-sm bg-ink/80 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-white">
                    {photo.tripType}
                  </span>
                </div>
                <figcaption className="p-4">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-gold">
                    {photo.destination} · Batch {photo.batch}
                  </p>
                  <h3 className="mt-1 font-serif text-lg font-semibold text-ink group-hover:text-royal">
                    {photo.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-ink-muted line-clamp-2">
                    {photo.caption}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        ) : (
          <div className="mt-6 rounded-sm border border-dashed border-line-strong bg-surface p-12 text-center text-sm text-ink-muted">
            No photographs match the selected filters.
          </div>
        )}
      </section>

      {/* 2. YouTube Embeds Section */}
      <section id="youtube" className="scroll-mt-24 border-t border-line pt-14">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="inline-flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-rose-700">
              <Youtube className="h-3.5 w-3.5" />
              Video Archive · youtube-nocookie.com
            </p>
            <h2 className="mt-1.5 font-serif text-2xl font-semibold text-ink sm:text-3xl">
              YouTube Highlights &amp; Talks
            </h2>
          </div>
          <a
            href={SITE_CONFIG.social.youtube}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-royal hover:underline"
          >
            Visit Channel ({SITE_CONFIG.social.youtubeHandle})
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>

        <div className="mt-5 flex flex-wrap gap-2" role="tablist" aria-label="Filter videos">
          {VIDEO_CATEGORIES.map((cat) => {
            const active = videoCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setVideoCategory(cat)}
                className={`rounded-sm border px-3.5 py-1.5 text-xs font-medium transition-colors ${
                  active
                    ? "border-royal bg-royal text-white"
                    : "border-line bg-surface text-ink-secondary hover:border-line-strong hover:text-ink"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
          {filteredVideos.map((video) => (
            <article
              key={video.id}
              className="flex flex-col overflow-hidden rounded-sm border border-line bg-surface"
            >
              <button
                type="button"
                onClick={() => setActiveVideo(video)}
                className="group relative aspect-video w-full overflow-hidden bg-ink text-left"
                aria-label={`Play video: ${video.title}`}
              >
                <Image
                  src={video.thumbnail}
                  alt={video.title}
                  fill
                  className="object-cover opacity-90 transition-transform duration-300 group-hover:scale-[1.03]"
                />
                <span className="absolute inset-0 flex items-center justify-center bg-ink/25 transition-colors group-hover:bg-ink/35">
                  <span className="flex h-14 w-14 items-center justify-center rounded-full bg-surface/95 text-royal shadow-lg transition-transform group-hover:scale-105">
                    <Play className="ml-0.5 h-6 w-6 fill-current" />
                  </span>
                </span>
                <span className="absolute bottom-3 right-3 rounded-sm bg-ink/85 px-2 py-0.5 font-mono text-[11px] text-white">
                  {video.duration}
                </span>
              </button>
              <div className="p-5">
                <div className="flex items-center justify-between text-[11px] text-ink-muted">
                  <span className="font-mono font-medium uppercase tracking-wider text-rose-700">
                    {video.category}
                  </span>
                  <span className="font-mono">{video.date}</span>
                </div>
                <h3 className="mt-2 font-serif text-xl font-semibold text-ink">
                  {video.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                  {video.description}
                </p>
              </div>
            </article>
          ))}
        </div>
        <p className="mt-4 text-xs text-ink-muted">
          Swap video IDs cleanly inside <code className="font-mono">/data/media.ts</code>. Playback uses privacy-enhanced <code className="font-mono">youtube-nocookie.com</code> embeds.
        </p>
      </section>

      {/* 3. Instagram Embeds Section */}
      <section id="instagram" className="scroll-mt-24 border-t border-line pt-14">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="inline-flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-gold">
              <Instagram className="h-3.5 w-3.5" />
              Social Snapshots
            </p>
            <h2 className="mt-1.5 font-serif text-2xl font-semibold text-ink sm:text-3xl">
              Instagram Posts &amp; Reels
            </h2>
          </div>
          <a
            href={SITE_CONFIG.social.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-royal hover:underline"
          >
            Follow {SITE_CONFIG.social.instagramHandle}
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {INSTAGRAM_POSTS.map((post) =>
            post.enableEmbed ? (
              <div
                key={post.id}
                className="overflow-hidden rounded-sm border border-line bg-surface p-2"
              >
                <blockquote
                  className="instagram-media"
                  data-instgrm-permalink={post.permalink}
                  data-instgrm-version="14"
                  style={{ margin: 0, width: "100%" }}
                >
                  <a
                    href={post.permalink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block p-4 text-xs text-royal underline"
                  >
                    View {post.title} on Instagram
                  </a>
                </blockquote>
              </div>
            ) : (
              <a
                key={post.id}
                href={post.permalink}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col overflow-hidden rounded-sm border border-line bg-surface transition-colors hover:border-royal"
              >
                <div className="relative aspect-[4/5] w-full overflow-hidden bg-surface-muted">
                  <Image
                    src={post.thumbnail}
                    alt={post.title}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                  />
                  <span className="absolute left-3 top-3 rounded-sm bg-ink/80 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-white">
                    {post.type}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-4">
                  <p className="font-mono text-[10px] text-ink-muted">
                    {post.handle} · {post.date}
                  </p>
                  <h3 className="mt-1.5 font-serif text-base font-semibold leading-snug text-ink group-hover:text-royal">
                    {post.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-ink-secondary">
                    {post.caption}
                  </p>
                  <span className="mt-auto inline-flex items-center gap-1 pt-3 text-xs font-medium text-royal">
                    Open on Instagram
                    <ExternalLink className="h-3 w-3" />
                  </span>
                </div>
              </a>
            )
          )}
        </div>
        <p className="mt-4 text-xs text-ink-muted">
          To render live official Instagram widgets, paste public post URLs in{" "}
          <code className="font-mono">/data/media.ts</code> and set{" "}
          <code className="font-mono">enableEmbed: true</code>. Fallback cards stay ready whenever embed scripts are blocked.
        </p>
      </section>

      {/* Lightbox Modal */}
      <Modal
        open={lightboxPhoto !== null}
        onClose={() => setLightboxPhoto(null)}
        maxWidthClass="max-w-4xl"
      >
        {lightboxPhoto && (
          <div>
            <div className="relative aspect-[3/2] w-full bg-ink">
              <Image
                src={lightboxPhoto.src}
                alt={lightboxPhoto.title}
                fill
                className="object-contain"
              />
            </div>
            <div className="border-t border-line bg-surface p-5">
              <p className="font-mono text-[11px] uppercase tracking-wider text-gold">
                {lightboxPhoto.destination} · {lightboxPhoto.tripType} · Batch {lightboxPhoto.batch} ({lightboxPhoto.date})
              </p>
              <h3 className="mt-1.5 font-serif text-xl font-semibold text-ink">
                {lightboxPhoto.title}
              </h3>
              <p className="mt-1.5 text-sm text-ink-secondary">{lightboxPhoto.caption}</p>
            </div>
          </div>
        )}
      </Modal>

      {/* YouTube Playback Modal */}
      <Modal
        open={activeVideo !== null}
        onClose={() => setActiveVideo(null)}
        title={activeVideo?.title}
        subtitle={
          activeVideo
            ? `${activeVideo.category} · ${activeVideo.duration} · ${activeVideo.date}`
            : undefined
        }
        maxWidthClass="max-w-4xl"
      >
        {activeVideo && (
          <div>
            <div className="relative aspect-video w-full bg-ink">
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${activeVideo.youtubeId}?autoplay=1&rel=0`}
                title={activeVideo.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="h-full w-full border-0"
              />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line bg-surface px-6 py-4">
              <p className="max-w-xl text-xs text-ink-secondary">
                {activeVideo.description}
              </p>
              <a
                href={`https://www.youtube.com/watch?v=${activeVideo.youtubeId}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-sm border border-line-strong px-3 py-1.5 text-xs font-medium text-ink hover:border-royal hover:text-royal"
              >
                Watch on YouTube
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
