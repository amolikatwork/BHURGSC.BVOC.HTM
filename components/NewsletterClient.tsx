"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Bell,
  BookOpen,
  CheckCircle2,
  Download,
  Mail,
  Newspaper,
} from "lucide-react";
import { useState, type FormEvent } from "react";
import { Modal } from "@/components/Modal";
import { NEWSLETTERS, type NewsletterIssue } from "@/data/newsletters";
import { NOTICES, type NoticeCategory } from "@/data/notices";

const NOTICE_CATEGORIES: Array<"All" | NoticeCategory> = [
  "All",
  "Exam",
  "Field Visit",
  "Submission",
  "Event",
  "Deadline",
];

export function NewsletterClient() {
  const [readerIssue, setReaderIssue] = useState<NewsletterIssue | null>(null);
  const [noticeFilter, setNoticeFilter] = useState<"All" | NoticeCategory>("All");
  const [email, setEmail] = useState("");
  const [subscribedEmail, setSubscribedEmail] = useState<string | null>(null);
  const [error, setError] = useState("");

  const filteredNotices = NOTICES.filter((n) =>
    noticeFilter === "All" ? true : n.category === noticeFilter
  );

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setError("Please enter a valid email address.");
      return;
    }
    setError("");
    setSubscribedEmail(trimmed);
    setEmail("");
  };

  return (
    <div className="container-portal space-y-16 py-12">
      {/* Newsletter Archive */}
      <section>
        <div className="flex flex-col justify-between gap-4 border-b border-line pb-5 sm:flex-row sm:items-end">
          <div>
            <p className="inline-flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-gold">
              <Newspaper className="h-3.5 w-3.5" />
              Departmental Publication
            </p>
            <h2 className="mt-1.5 font-serif text-2xl font-semibold text-ink sm:text-3xl">
              The Vindhya Dispatch Archive
            </h2>
          </div>
          <span className="font-mono text-xs text-ink-muted">
            {NEWSLETTERS.length} published issues
          </span>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {NEWSLETTERS.map((issue) => (
            <article
              key={issue.id}
              className="flex flex-col overflow-hidden rounded-sm border border-line bg-surface"
            >
              <div className="relative aspect-[16/10] w-full bg-surface-muted">
                <Image
                  src={issue.coverImage}
                  alt={issue.title}
                  fill
                  className="object-cover"
                />
                <span className="absolute left-3 top-3 rounded-sm bg-ink/85 px-2.5 py-1 font-mono text-[10px] font-medium uppercase tracking-wider text-white">
                  {issue.issueNumber}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-5 sm:p-6">
                <p className="font-mono text-[11px] text-ink-muted">
                  {issue.season} · {issue.date}
                </p>
                <h3 className="mt-2 font-serif text-xl font-semibold leading-snug text-ink">
                  {issue.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary">
                  {issue.coverSummary}
                </p>

                <ul className="mt-4 space-y-1.5 border-t border-line pt-4 text-xs text-ink-secondary">
                  {issue.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-royal" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-auto flex items-center gap-2 pt-5">
                  <button
                    type="button"
                    onClick={() => setReaderIssue(issue)}
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-sm bg-royal px-3 py-2 text-xs font-medium text-white transition-colors hover:bg-royal-hover"
                  >
                    <BookOpen className="h-3.5 w-3.5" />
                    Read Online
                  </button>
                  <a
                    href={issue.pdfPath}
                    download
                    className="inline-flex items-center justify-center gap-1.5 rounded-sm border border-line-strong bg-surface px-3 py-2 text-xs font-medium text-ink transition-colors hover:border-royal hover:text-royal"
                  >
                    <Download className="h-3.5 w-3.5" />
                    {issue.fileSize}
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Lightweight Subscription Box */}
      <section className="rounded-sm border border-line bg-surface p-6 sm:p-8">
        <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="inline-flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-royal">
              <Mail className="h-3.5 w-3.5" />
              Stay Updated
            </p>
            <h2 className="mt-2 font-serif text-2xl font-semibold text-ink">
              Subscribe to Semester Dispatches
            </h2>
            <p className="mt-2 text-sm text-ink-secondary">
              Receive newly published editions of The Vindhya Dispatch, major exam circulars, and alumni stories straight to your inbox.
            </p>
          </div>

          <div className="lg:col-span-6">
            {subscribedEmail ? (
              <div className="flex items-start gap-3 rounded-sm border border-emerald-200 bg-emerald-50 p-4 text-emerald-900">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" />
                <div>
                  <p className="text-sm font-semibold">Subscription recorded</p>
                  <p className="mt-0.5 text-xs text-emerald-800">
                    Thank you! <span className="font-mono">{subscribedEmail}</span> will be added to the next mailing list update.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubscribedEmail(null)}
                    className="mt-2 text-xs font-medium underline"
                  >
                    Subscribe another address
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} noValidate className="space-y-2">
                <div className="flex flex-col gap-2.5 sm:flex-row">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (error) setError("");
                    }}
                    placeholder="student@bhu.ac.in or personal email"
                    aria-label="Email address for newsletter subscription"
                    className="flex-1 rounded-sm border border-line-strong bg-paper px-4 py-2.5 text-sm text-ink placeholder:text-ink-muted focus:border-royal focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="rounded-sm bg-royal px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-royal-hover"
                  >
                    Subscribe
                  </button>
                </div>
                {error && <p className="text-xs text-rose-700">{error}</p>}
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Departmental Notices Board (Anchor for Top Notice Ticker) */}
      <section id="notices" className="scroll-mt-24">
        <div className="flex flex-col justify-between gap-4 border-b border-line pb-5 sm:flex-row sm:items-end">
          <div>
            <p className="inline-flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-royal">
              <Bell className="h-3.5 w-3.5" />
              Official Circulars
            </p>
            <h2 className="mt-1.5 font-serif text-2xl font-semibold text-ink sm:text-3xl">
              Notices &amp; Announcements
            </h2>
          </div>
          <span className="font-mono text-xs text-ink-muted">
            {filteredNotices.length} active notice{filteredNotices.length === 1 ? "" : "s"}
          </span>
        </div>

        <div className="mt-5 flex flex-wrap gap-2">
          {NOTICE_CATEGORIES.map((cat) => {
            const active = noticeFilter === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setNoticeFilter(cat)}
                className={`rounded-sm border px-3 py-1.5 text-xs font-medium transition-colors ${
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

        <div className="mt-5 divide-y divide-line rounded-sm border border-line bg-surface">
          {filteredNotices.map((notice) => (
            <article key={notice.id} className="p-5 sm:p-6">
              <div className="flex flex-wrap items-center gap-2 text-[11px]">
                <span className="rounded-sm bg-royal-soft px-2 py-0.5 font-mono font-semibold uppercase tracking-wide text-royal">
                  {notice.category}
                </span>
                <span className="font-mono text-ink-muted">Posted {notice.date}</span>
                {notice.dueDate && (
                  <>
                    <span className="text-ink-muted">·</span>
                    <span className="font-mono font-medium text-gold">
                      Due {notice.dueDate}
                    </span>
                  </>
                )}
                <span className="text-ink-muted">·</span>
                <span className="text-ink-secondary">{notice.batchScope}</span>
              </div>

              <div className="mt-2.5 flex flex-col justify-between gap-4 md:flex-row md:items-start">
                <div className="max-w-3xl">
                  <h3 className="font-serif text-xl font-semibold text-ink">
                    {notice.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-secondary">
                    {notice.summary}
                  </p>
                </div>

                {notice.actionHref && notice.actionLabel && (
                  <Link
                    href={notice.actionHref}
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-sm border border-line-strong bg-paper px-3.5 py-2 text-xs font-medium text-ink transition-colors hover:border-royal hover:text-royal"
                  >
                    {notice.actionLabel}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Web Reader Modal */}
      <Modal
        open={readerIssue !== null}
        onClose={() => setReaderIssue(null)}
        title={readerIssue ? `${readerIssue.issueNumber}: ${readerIssue.title}` : undefined}
        subtitle={readerIssue ? `${readerIssue.season} · ${readerIssue.date}` : undefined}
        maxWidthClass="max-w-3xl"
      >
        {readerIssue && (
          <div className="p-6 sm:p-8">
            <blockquote className="border-l-2 border-gold bg-gold-soft/60 px-4 py-3 font-serif text-base italic text-ink">
              &ldquo;{readerIssue.editorNote}&rdquo;
            </blockquote>

            <div className="mt-6 space-y-6">
              {readerIssue.sections.map((section) => (
                <div key={section.heading}>
                  <h4 className="font-serif text-lg font-semibold text-ink">
                    {section.heading}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                    {section.body}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-5">
              <span className="font-mono text-xs text-ink-muted">
                PDF Edition · {readerIssue.fileSize}
              </span>
              <a
                href={readerIssue.pdfPath}
                download
                className="inline-flex items-center gap-1.5 rounded-sm bg-royal px-4 py-2 text-xs font-medium text-white hover:bg-royal-hover"
              >
                <Download className="h-3.5 w-3.5" />
                Download Full PDF
              </a>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
