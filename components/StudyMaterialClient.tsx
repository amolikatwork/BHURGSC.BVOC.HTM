"use client";

import {
  Download,
  ExternalLink,
  Eye,
  FileText,
  FolderOpen,
  RotateCcw,
  Search,
} from "lucide-react";
import { useMemo, useState } from "react";
import { Modal } from "@/components/Modal";
import {
  STUDY_MATERIALS,
  type MaterialCategory,
  type StudyResource,
} from "@/data/studyMaterial";

const TABS: MaterialCategory[] = ["PYQs", "Lecture Notes", "Reference Guides"];

export function StudyMaterialClient() {
  const [activeTab, setActiveTab] = useState<MaterialCategory>("PYQs");
  const [query, setQuery] = useState("");
  const [semester, setSemester] = useState<string>("all");
  const [year, setYear] = useState<string>("all");
  const [subjectCode, setSubjectCode] = useState<string>("all");
  const [previewItem, setPreviewItem] = useState<StudyResource | null>(null);

  const tabItems = useMemo(
    () => STUDY_MATERIALS.filter((item) => item.category === activeTab),
    [activeTab]
  );

  const availableYears = useMemo(
    () => Array.from(new Set(STUDY_MATERIALS.map((i) => i.year))).sort().reverse(),
    []
  );

  const availableCodes = useMemo(
    () => Array.from(new Set(STUDY_MATERIALS.map((i) => i.subjectCode))).sort(),
    []
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return tabItems.filter((item) => {
      if (semester !== "all" && String(item.semester) !== semester) return false;
      if (year !== "all" && item.year !== year) return false;
      if (subjectCode !== "all" && item.subjectCode !== subjectCode) return false;
      if (
        q &&
        !`${item.title} ${item.subjectCode} ${item.subjectTitle} ${item.description}`
          .toLowerCase()
          .includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [tabItems, query, semester, year, subjectCode]);

  const hasFilters =
    query.trim() !== "" || semester !== "all" || year !== "all" || subjectCode !== "all";

  const resetFilters = () => {
    setQuery("");
    setSemester("all");
    setYear("all");
    setSubjectCode("all");
  };

  return (
    <div className="container-portal py-10 sm:py-12">
      {/* Category Tabs */}
      <div
        className="flex flex-wrap items-center gap-2 border-b border-line pb-4"
        role="tablist"
        aria-label="Study material categories"
      >
        {TABS.map((tab) => {
          const active = activeTab === tab;
          const count = STUDY_MATERIALS.filter((i) => i.category === tab).length;
          return (
            <button
              key={tab}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveTab(tab)}
              className={`inline-flex items-center gap-2 rounded-sm border px-4 py-2 text-sm font-medium transition-colors ${
                active
                  ? "border-royal bg-royal text-white"
                  : "border-line bg-surface text-ink-secondary hover:border-line-strong hover:text-ink"
              }`}
            >
              <span>{tab}</span>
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

      {/* Search & Filters */}
      <div className="mt-6 grid grid-cols-1 gap-3 rounded-sm border border-line bg-surface p-4 sm:grid-cols-2 lg:grid-cols-12">
        <div className="relative lg:col-span-5">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by topic, title, or subject..."
            className="w-full rounded-sm border border-line bg-paper py-2 pl-9 pr-3 text-sm text-ink placeholder:text-ink-muted focus:border-royal focus:outline-none"
          />
        </div>

        <select
          aria-label="Filter by semester"
          value={semester}
          onChange={(e) => setSemester(e.target.value)}
          className="rounded-sm border border-line bg-paper px-3 py-2 text-sm text-ink focus:border-royal focus:outline-none lg:col-span-2"
        >
          <option value="all">All Semesters</option>
          {[1, 2, 3, 4, 5, 6].map((sem) => (
            <option key={sem} value={String(sem)}>
              Semester {sem}
            </option>
          ))}
        </select>

        <select
          aria-label="Filter by year"
          value={year}
          onChange={(e) => setYear(e.target.value)}
          className="rounded-sm border border-line bg-paper px-3 py-2 text-sm text-ink focus:border-royal focus:outline-none lg:col-span-2"
        >
          <option value="all">All Years</option>
          {availableYears.map((y) => (
            <option key={y} value={y}>
              {y}
            </option>
          ))}
        </select>

        <select
          aria-label="Filter by subject code"
          value={subjectCode}
          onChange={(e) => setSubjectCode(e.target.value)}
          className="rounded-sm border border-line bg-paper px-3 py-2 text-sm text-ink focus:border-royal focus:outline-none lg:col-span-2"
        >
          <option value="all">All Codes</option>
          {availableCodes.map((code) => (
            <option key={code} value={code}>
              {code}
            </option>
          ))}
        </select>

        <button
          type="button"
          onClick={resetFilters}
          disabled={!hasFilters}
          className="inline-flex items-center justify-center gap-1.5 rounded-sm border border-line bg-surface-muted px-3 py-2 text-xs font-medium text-ink-secondary transition-colors hover:border-line-strong hover:text-ink disabled:cursor-not-allowed disabled:opacity-45 lg:col-span-1"
          title="Reset filters"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span className="lg:hidden">Reset</span>
        </button>
      </div>

      {/* Results count */}
      <div className="mt-5 flex items-center justify-between text-xs text-ink-muted">
        <span className="font-mono">
          {filtered.length} resource{filtered.length === 1 ? "" : "s"} in {activeTab}
        </span>
        <span>
          Files served from <code className="font-mono">/public/assets/study-material/</code>
        </span>
      </div>

      {/* Cards Grid */}
      {filtered.length > 0 ? (
        <div className="mt-4 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((item) => (
            <article
              key={item.id}
              className="flex flex-col rounded-sm border border-line bg-surface p-5 transition-colors hover:border-line-strong"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="rounded-sm bg-royal-soft px-2 py-0.5 font-mono text-[11px] font-semibold text-royal">
                    {item.subjectCode}
                  </span>
                  <span className="rounded-sm border border-line bg-surface-muted px-2 py-0.5 font-mono text-[10px] text-ink-secondary">
                    Sem {item.semester}
                  </span>
                </div>
                <span className="font-mono text-[11px] text-gold">{item.year}</span>
              </div>

              <h3 className="mt-3 font-serif text-lg font-semibold leading-snug text-ink">
                {item.title}
              </h3>
              <p className="mt-1 text-xs font-medium text-ink-muted">{item.subjectTitle}</p>
              <p className="mt-2.5 text-xs leading-relaxed text-ink-secondary">
                {item.description}
              </p>

              <div className="mt-auto pt-5">
                <div className="flex items-center justify-between border-t border-line pt-3 text-[11px] text-ink-muted">
                  <span className="inline-flex items-center gap-1 font-mono">
                    <FileText className="h-3.5 w-3.5 text-royal" />
                    {item.fileType} · {item.fileSize}
                  </span>
                </div>

                <div className="mt-3 flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setPreviewItem(item)}
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-sm border border-line-strong bg-surface px-3 py-2 text-xs font-medium text-ink transition-colors hover:border-royal hover:text-royal"
                  >
                    <Eye className="h-3.5 w-3.5" />
                    Preview
                  </button>
                  <a
                    href={item.pdfPath}
                    download
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-sm bg-royal px-3 py-2 text-xs font-medium text-white transition-colors hover:bg-royal-hover"
                  >
                    <Download className="h-3.5 w-3.5" />
                    PDF
                  </a>
                  {item.driveUrl && (
                    <a
                      href={item.driveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-sm border border-line text-ink-secondary transition-colors hover:border-royal hover:text-royal"
                      title="Open on Google Drive"
                      aria-label={`Open ${item.title} on Google Drive`}
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="mt-6 flex flex-col items-center rounded-sm border border-dashed border-line-strong bg-surface px-6 py-16 text-center">
          <FolderOpen className="h-8 w-8 text-ink-muted" />
          <h3 className="mt-3 font-serif text-xl font-semibold text-ink">
            No matching resources found
          </h3>
          <p className="mt-1.5 max-w-md text-sm text-ink-muted">
            Try clearing one or more filters, or switch to another category tab.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-5 rounded-sm border border-line-strong px-4 py-2 text-xs font-medium text-ink hover:border-royal hover:text-royal"
          >
            Clear All Filters
          </button>
        </div>
      )}

      {/* Preview Modal */}
      <Modal
        open={previewItem !== null}
        onClose={() => setPreviewItem(null)}
        title={previewItem?.title}
        subtitle={
          previewItem
            ? `${previewItem.subjectCode} · Semester ${previewItem.semester} · ${previewItem.year} · ${previewItem.fileSize}`
            : undefined
        }
        maxWidthClass="max-w-4xl"
      >
        {previewItem && (
          <div className="flex flex-col">
            <div className="h-[62vh] w-full bg-surface-muted">
              <iframe
                src={previewItem.pdfPath}
                title={previewItem.title}
                className="h-full w-full border-0"
              />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line bg-surface px-6 py-4">
              <p className="text-xs text-ink-muted">
                If your browser blocks inline PDF preview, open or download directly.
              </p>
              <div className="flex items-center gap-2">
                {previewItem.driveUrl && (
                  <a
                    href={previewItem.driveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-sm border border-line-strong px-3 py-2 text-xs font-medium text-ink hover:border-royal hover:text-royal"
                  >
                    Google Drive
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
                <a
                  href={previewItem.pdfPath}
                  download
                  className="inline-flex items-center gap-1.5 rounded-sm bg-royal px-4 py-2 text-xs font-medium text-white hover:bg-royal-hover"
                >
                  <Download className="h-3.5 w-3.5" />
                  Download PDF
                </a>
              </div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
