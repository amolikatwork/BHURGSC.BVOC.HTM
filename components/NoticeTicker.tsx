"use client";

import Link from "next/link";
import { Bell, ChevronRight, X } from "lucide-react";
import { useEffect, useState } from "react";
import { NOTICES, type NoticeCategory } from "@/data/notices";

const STORAGE_KEY = "rgsc-htm-notice-ticker-dismissed-v1";

const CATEGORY_STYLES: Record<NoticeCategory, string> = {
  Exam: "bg-royal/10 text-royal border-royal/20",
  "Field Visit": "bg-emerald-50 text-emerald-800 border-emerald-200",
  Submission: "bg-amber-50 text-amber-800 border-amber-200",
  Deadline: "bg-rose-50 text-rose-800 border-rose-200",
  Event: "bg-indigo-50 text-indigo-800 border-indigo-200",
  General: "bg-neutral-100 text-neutral-700 border-neutral-200",
};

export function NoticeTicker() {
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    try {
      if (sessionStorage.getItem(STORAGE_KEY) === "1") {
        setDismissed(true);
      }
    } catch {
      // sessionStorage may be unavailable
    }
  }, []);

  const handleDismiss = () => {
    setDismissed(true);
    try {
      sessionStorage.setItem(STORAGE_KEY, "1");
    } catch {
      // ignore
    }
  };

  if (dismissed || NOTICES.length === 0) {
    return null;
  }

  const doubled = [...NOTICES, ...NOTICES];

  return (
    <div
      className="ticker-wrapper no-print relative border-b border-line bg-surface-muted/90 text-ink"
      role="region"
      aria-label="Latest departmental notices"
    >
      <div className="container-portal flex items-center gap-3 py-2">
        <Link
          href="/newsletter#notices"
          className="inline-flex shrink-0 items-center gap-1.5 rounded-sm bg-royal px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-white transition-colors hover:bg-royal-hover"
        >
          <Bell className="h-3 w-3" aria-hidden="true" />
          Notices
        </Link>

        <div className="relative min-w-0 flex-1 overflow-hidden">
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-6 bg-gradient-to-r from-surface-muted to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-6 bg-gradient-to-l from-surface-muted to-transparent" />

          <div className="ticker-track items-center gap-8 pr-8">
            {doubled.map((notice, idx) => (
              <Link
                key={`${notice.id}-${idx}`}
                href={`/newsletter#notices`}
                className="group inline-flex shrink-0 items-center gap-2 whitespace-nowrap text-[13px] text-ink-secondary transition-colors hover:text-royal"
              >
                <span
                  className={`inline-flex items-center rounded-sm border px-1.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wide ${CATEGORY_STYLES[notice.category]}`}
                >
                  {notice.category}
                </span>
                <span className="font-medium text-ink group-hover:text-royal">
                  {notice.title}
                </span>
                {notice.dueDate && (
                  <span className="font-mono text-[11px] text-ink-muted">
                    (Due {notice.dueDate})
                  </span>
                )}
                <ChevronRight
                  className="h-3.5 w-3.5 text-ink-muted transition-transform group-hover:translate-x-0.5 group-hover:text-royal"
                  aria-hidden="true"
                />
              </Link>
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={handleDismiss}
          className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-sm border border-transparent text-ink-muted transition-colors hover:border-line-strong hover:bg-surface hover:text-ink"
          aria-label="Dismiss announcement bar"
          title="Dismiss notices"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}
