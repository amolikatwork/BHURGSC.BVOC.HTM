"use client";

import Image from "next/image";
import { Award, Calendar, MapPin, Users } from "lucide-react";
import { useState } from "react";
import { Modal } from "@/components/Modal";
import {
  ACHIEVEMENTS_EVENTS,
  type AchievementEventItem,
  type EntryKind,
} from "@/data/achievementsEvents";

type FilterOption = "All" | EntryKind;

const FILTERS: FilterOption[] = ["All", "Achievement", "Event & Field Visit"];

export function AchievementsEventsClient() {
  const [filter, setFilter] = useState<FilterOption>("All");
  const [selected, setSelected] = useState<AchievementEventItem | null>(null);
  const [activePhotoIndex, setActivePhotoIndex] = useState(0);

  const items = ACHIEVEMENTS_EVENTS.filter((item) =>
    filter === "All" ? true : item.kind === filter
  );

  const openModal = (item: AchievementEventItem) => {
    setSelected(item);
    setActivePhotoIndex(0);
  };

  return (
    <div className="container-portal py-10 sm:py-12">
      {/* Filter Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-line pb-5">
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter entries">
          {FILTERS.map((opt) => {
            const active = filter === opt;
            const count = ACHIEVEMENTS_EVENTS.filter((i) =>
              opt === "All" ? true : i.kind === opt
            ).length;
            return (
              <button
                key={opt}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(opt)}
                className={`inline-flex items-center gap-2 rounded-sm border px-4 py-2 text-sm font-medium transition-colors ${
                  active
                    ? "border-royal bg-royal text-white"
                    : "border-line bg-surface text-ink-secondary hover:border-line-strong hover:text-ink"
                }`}
              >
                <span>
                  {opt === "All"
                    ? "All Entries"
                    : opt === "Achievement"
                      ? "Student & Batch Achievements"
                      : "Events & Field Visits"}
                </span>
                <span
                  className={`rounded-sm px-1.5 py-0.5 font-mono text-[10px] ${
                    active ? "bg-white/20 text-white" : "bg-surface-muted text-ink-muted"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>
        <span className="font-mono text-xs text-ink-muted">
          Click any card for full report &amp; photos
        </span>
      </div>

      {/* Cards Grid */}
      <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => {
          const isAchievement = item.kind === "Achievement";
          return (
            <article
              key={item.id}
              onClick={() => openModal(item)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  openModal(item);
                }
              }}
              tabIndex={0}
              role="button"
              className="group flex cursor-pointer flex-col overflow-hidden rounded-sm border border-line bg-surface text-left transition-colors hover:border-royal focus-visible:border-royal"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-surface-muted">
                <Image
                  src={item.photos[0].src}
                  alt={item.title}
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
                <span
                  className={`absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-sm px-2.5 py-1 font-mono text-[10px] font-medium uppercase tracking-wider text-white ${
                    isAchievement ? "bg-gold" : "bg-royal"
                  }`}
                >
                  {isAchievement && <Award className="h-3 w-3" />}
                  {item.category}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-5">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-ink-muted">
                  <span className="inline-flex items-center gap-1 font-mono">
                    <Calendar className="h-3 w-3" />
                    {item.date}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="h-3 w-3 text-gold" />
                    {item.location}
                  </span>
                </div>

                <h3 className="mt-2.5 font-serif text-xl font-semibold leading-snug text-ink group-hover:text-royal">
                  {item.title}
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                  {item.summary}
                </p>

                <div className="mt-auto flex items-center justify-between border-t border-line pt-4 text-xs">
                  <span className="inline-flex items-center gap-1 text-ink-muted">
                    <Users className="h-3.5 w-3.5" />
                    {item.batch}
                  </span>
                  {item.highlightMetric && (
                    <span className="font-mono text-[11px] font-medium text-royal">
                      {item.highlightMetric}
                    </span>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Detail Modal */}
      <Modal
        open={selected !== null}
        onClose={() => setSelected(null)}
        title={selected?.title}
        subtitle={
          selected
            ? `${selected.kind} · ${selected.category} · ${selected.date}`
            : undefined
        }
        maxWidthClass="max-w-3xl"
      >
        {selected && (
          <div className="p-5 sm:p-6">
            {/* Active Photo */}
            <figure className="overflow-hidden rounded-sm border border-line bg-surface-muted">
              <div className="relative aspect-[16/9] w-full">
                <Image
                  src={selected.photos[activePhotoIndex]?.src ?? selected.photos[0].src}
                  alt={selected.photos[activePhotoIndex]?.caption ?? selected.title}
                  fill
                  className="object-cover"
                />
              </div>
              <figcaption className="border-t border-line bg-paper px-4 py-2.5 text-xs text-ink-secondary">
                {selected.photos[activePhotoIndex]?.caption}
              </figcaption>
            </figure>

            {/* Thumbnail switcher */}
            {selected.photos.length > 1 && (
              <div className="mt-3 flex gap-2">
                {selected.photos.map((photo, idx) => (
                  <button
                    key={`${photo.src}-${idx}`}
                    type="button"
                    onClick={() => setActivePhotoIndex(idx)}
                    className={`relative h-14 w-24 overflow-hidden rounded-sm border transition-all ${
                      activePhotoIndex === idx
                        ? "border-royal ring-2 ring-royal/30"
                        : "border-line opacity-75 hover:opacity-100"
                    }`}
                    aria-label={`View photo ${idx + 1}`}
                  >
                    <Image src={photo.src} alt="" fill className="object-cover" />
                  </button>
                ))}
              </div>
            )}

            {/* Metadata strip */}
            <div className="mt-5 grid grid-cols-1 gap-3 rounded-sm border border-line bg-paper p-4 text-xs sm:grid-cols-3">
              <div>
                <p className="font-mono uppercase tracking-wider text-ink-muted">Date</p>
                <p className="mt-1 font-medium text-ink">{selected.date}</p>
              </div>
              <div>
                <p className="font-mono uppercase tracking-wider text-ink-muted">Location</p>
                <p className="mt-1 font-medium text-ink">{selected.location}</p>
              </div>
              <div>
                <p className="font-mono uppercase tracking-wider text-ink-muted">Batch</p>
                <p className="mt-1 font-medium text-ink">{selected.batch}</p>
              </div>
            </div>

            <p className="mt-5 text-sm leading-relaxed text-ink-secondary">
              {selected.summary}
            </p>

            <h4 className="mt-5 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-royal">
              Key Highlights
            </h4>
            <ul className="mt-2.5 space-y-2 text-sm text-ink-secondary">
              {selected.details.map((line) => (
                <li key={line} className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </Modal>
    </div>
  );
}
