"use client";

import {
  Download,
  ExternalLink,
  Eye,
  FileText,
  FolderOpen,
  Search,
} from "lucide-react";
import { useMemo, useState } from "react";
import { Modal } from "@/components/Modal";
import {
  DOCUMENTS,
  type DocumentCategory,
  type PortalDocument,
} from "@/data/documents";

const CATEGORIES: Array<"All" | DocumentCategory> = [
  "All",
  "Syllabus",
  "Academic Calendar",
  "Internship & NOC",
  "Student Guidelines",
  "Field Visits",
  "Exams & Fees",
];

export function DocumentsClient() {
  const [category, setCategory] = useState<"All" | DocumentCategory>("All");
  const [query, setQuery] = useState("");
  const [previewDoc, setPreviewDoc] = useState<PortalDocument | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return DOCUMENTS.filter((doc) => {
      if (category !== "All" && doc.category !== category) return false;
      if (
        q &&
        !`${doc.title} ${doc.category} ${doc.description}`.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [category, query]);

  return (
    <div className="container-portal py-10 sm:py-12">
      {/* Category Pills & Search */}
      <div className="flex flex-col gap-4 border-b border-line pb-5 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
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

        <div className="relative w-full lg:w-72">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter documents..."
            className="w-full rounded-sm border border-line bg-surface py-2 pl-9 pr-3 text-sm text-ink placeholder:text-ink-muted focus:border-royal focus:outline-none"
          />
        </div>
      </div>

      {/* Scannable List Repository */}
      {filtered.length > 0 ? (
        <div className="mt-6 divide-y divide-line rounded-sm border border-line bg-surface">
          {filtered.map((doc) => (
            <article
              key={doc.id}
              className="flex flex-col gap-4 p-5 transition-colors hover:bg-paper/70 md:flex-row md:items-center md:justify-between"
            >
              <div className="flex items-start gap-4">
                <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-sm border border-royal/20 bg-royal-soft text-royal">
                  <FileText className="h-4.5 w-4.5" />
                </span>
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-[11px]">
                    <span className="font-mono font-semibold uppercase tracking-wide text-royal">
                      {doc.category}
                    </span>
                    {doc.essential && (
                      <span className="rounded-sm bg-gold-soft px-1.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wide text-gold">
                        Essential
                      </span>
                    )}
                    <span className="rounded-sm border border-line bg-surface-muted px-1.5 py-0.5 font-mono text-[10px] text-ink-secondary">
                      {doc.fileType} · {doc.fileSize}
                    </span>
                    <span className="font-mono text-ink-muted">
                      Updated {doc.lastUpdated}
                    </span>
                  </div>
                  <h3 className="mt-1.5 font-serif text-lg font-semibold text-ink">
                    {doc.title}
                  </h3>
                  <p className="mt-1 max-w-2xl text-xs leading-relaxed text-ink-secondary">
                    {doc.description}
                  </p>
                </div>
              </div>

              <div className="flex shrink-0 flex-wrap items-center gap-2 md:pl-4">
                <button
                  type="button"
                  onClick={() => setPreviewDoc(doc)}
                  className="inline-flex items-center gap-1.5 rounded-sm border border-line-strong bg-surface px-3 py-2 text-xs font-medium text-ink transition-colors hover:border-royal hover:text-royal"
                >
                  <Eye className="h-3.5 w-3.5" />
                  View
                </button>
                <a
                  href={doc.href}
                  download
                  className="inline-flex items-center gap-1.5 rounded-sm bg-royal px-3.5 py-2 text-xs font-medium text-white transition-colors hover:bg-royal-hover"
                >
                  <Download className="h-3.5 w-3.5" />
                  Download
                </a>
                {doc.driveUrl && (
                  <a
                    href={doc.driveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-sm border border-line text-ink-secondary hover:border-royal hover:text-royal"
                    title="Open on Google Drive"
                    aria-label={`Open ${doc.title} on Google Drive`}
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="mt-6 flex flex-col items-center rounded-sm border border-dashed border-line-strong bg-surface p-14 text-center">
          <FolderOpen className="h-8 w-8 text-ink-muted" />
          <h3 className="mt-3 font-serif text-xl font-semibold text-ink">
            No documents found
          </h3>
          <p className="mt-1 text-sm text-ink-muted">
            Clear your search or choose another category pill.
          </p>
        </div>
      )}

      <p className="mt-5 text-xs text-ink-muted">
        Placeholder PDFs live inside{" "}
        <code className="font-mono text-ink-secondary">/public/assets/documents/</code>.
        Replace them directly or update links in{" "}
        <code className="font-mono text-ink-secondary">/data/documents.ts</code>.
      </p>

      {/* Preview Modal */}
      <Modal
        open={previewDoc !== null}
        onClose={() => setPreviewDoc(null)}
        title={previewDoc?.title}
        subtitle={
          previewDoc
            ? `${previewDoc.category} · ${previewDoc.fileType} (${previewDoc.fileSize}) · Updated ${previewDoc.lastUpdated}`
            : undefined
        }
        maxWidthClass="max-w-4xl"
      >
        {previewDoc && (
          <div>
            <div className="h-[62vh] w-full bg-surface-muted">
              <iframe
                src={previewDoc.href}
                title={previewDoc.title}
                className="h-full w-full border-0"
              />
            </div>
            <div className="flex items-center justify-end gap-2 border-t border-line bg-surface px-6 py-4">
              <a
                href={previewDoc.href}
                download
                className="inline-flex items-center gap-1.5 rounded-sm bg-royal px-4 py-2 text-xs font-medium text-white hover:bg-royal-hover"
              >
                <Download className="h-3.5 w-3.5" />
                Download PDF
              </a>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
