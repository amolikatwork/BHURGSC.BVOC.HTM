"use client";

import Link from "next/link";
import { BookOpen, Briefcase, CheckCircle2, Layers } from "lucide-react";
import { useState } from "react";
import { CAREER_PATHS, PROGRAM_OVERVIEW, SUBJECTS } from "@/data/curriculum";

const SEMESTERS: Array<1 | 2 | 3 | 4 | 5 | 6> = [1, 2, 3, 4, 5, 6];

export function CourseOverviewClient() {
  const [activeSemester, setActiveSemester] = useState<1 | 2 | 3 | 4 | 5 | 6>(5);

  const visibleSubjects = SUBJECTS.filter((s) => s.semester === activeSemester);
  const semesterCredits = visibleSubjects.reduce((acc, s) => acc + s.credits, 0);

  return (
    <div className="container-portal space-y-16 py-12">
      {/* Program Structure + Skill/Theory Split */}
      <section className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="space-y-5 lg:col-span-7">
          <div className="flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-royal">
            <Layers className="h-3.5 w-3.5" />
            Program Structure
          </div>
          <h2 className="font-serif text-2xl font-semibold text-ink sm:text-3xl">
            3-Year / 6-Semester Vocational Framework
          </h2>
          <p className="text-sm leading-relaxed text-ink-secondary sm:text-[15px]">
            Designed around the UGC National Skills Qualifications Framework (NSQF), the B.Voc HTM program integrates academic theory with practical service labs, field surveys, airline fare training, and industrial internships.
          </p>

          <ul className="space-y-2.5 pt-1">
            {PROGRAM_OVERVIEW.highlights.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm text-ink-secondary">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          {/* Exit Options */}
          <div className="grid grid-cols-1 gap-3 pt-2 sm:grid-cols-3">
            {PROGRAM_OVERVIEW.exitOptions.map((exit) => (
              <div
                key={exit.level}
                className="rounded-sm border border-line bg-surface p-4"
              >
                <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-royal">
                  {exit.level}
                </p>
                <p className="mt-1.5 text-sm font-semibold leading-snug text-ink">
                  {exit.award}
                </p>
                <p className="mt-2 font-mono text-[11px] text-ink-muted">{exit.credits}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Skill vs Theory Split Card */}
        <div className="flex flex-col justify-between rounded-sm border border-line bg-surface p-6 lg:col-span-5">
          <div>
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-gold">
              Curriculum Balance
            </p>
            <h3 className="mt-2 font-serif text-xl font-semibold text-ink">
              Skill vs. Theory Split
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-ink-muted">
              Vocational structure emphasizes experiential competence alongside foundational management literacy.
            </p>

            {/* Stacked Visual Bar */}
            <div className="mt-6 flex h-3 w-full overflow-hidden rounded-sm bg-surface-muted">
              <div className="bg-royal" style={{ width: "60%" }} title="60% Skill & Practical" />
              <div className="bg-gold" style={{ width: "40%" }} title="40% Theory & General" />
            </div>

            <div className="mt-6 space-y-5">
              {PROGRAM_OVERVIEW.skillTheorySplit.map((part, idx) => (
                <div key={part.label} className="border-t border-line pt-4 first:border-t-0 first:pt-0">
                  <div className="flex items-baseline justify-between">
                    <span className="flex items-center gap-2 text-sm font-semibold text-ink">
                      <span
                        className={`h-2.5 w-2.5 rounded-xs ${
                          idx === 0 ? "bg-royal" : "bg-gold"
                        }`}
                      />
                      {part.label}
                    </span>
                    <span className="font-mono text-lg font-semibold text-ink">
                      {part.percentage}%
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-ink-secondary">
                    {part.note}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-6 border-t border-line pt-4">
            <Link
              href="/documents"
              className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-royal hover:underline"
            >
              Download Official Syllabus PDF →
            </Link>
          </div>
        </div>
      </section>

      {/* Interactive Semester Tabs */}
      <section id="curriculum" className="scroll-mt-24">
        <div className="flex flex-col justify-between gap-4 border-b border-line pb-5 sm:flex-row sm:items-end">
          <div>
            <p className="inline-flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-royal">
              <BookOpen className="h-3.5 w-3.5" />
              Interactive Syllabus Browser
            </p>
            <h2 className="mt-1.5 font-serif text-2xl font-semibold text-ink sm:text-3xl">
              Subjects by Semester
            </h2>
          </div>
          <p className="font-mono text-xs text-ink-muted">
            Showing {visibleSubjects.length} subjects · {semesterCredits} credits (Sem {activeSemester})
          </p>
        </div>

        {/* Filter Tabs */}
        <div
          className="mt-6 flex flex-wrap gap-2"
          role="tablist"
          aria-label="Filter subjects by semester"
        >
          {SEMESTERS.map((sem) => {
            const active = activeSemester === sem;
            const hasFeatured = SUBJECTS.some((s) => s.semester === sem && s.featured);
            return (
              <button
                key={sem}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveSemester(sem)}
                className={`inline-flex items-center gap-2 rounded-sm border px-4 py-2 text-sm font-medium transition-colors ${
                  active
                    ? "border-royal bg-royal text-white"
                    : "border-line bg-surface text-ink-secondary hover:border-line-strong hover:text-ink"
                }`}
              >
                <span>Semester {sem}</span>
                {hasFeatured && !active && (
                  <span className="h-1.5 w-1.5 rounded-full bg-gold" title="Contains core highlighted subjects" />
                )}
              </button>
            );
          })}
        </div>

        {/* Subject Cards */}
        <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
          {visibleSubjects.map((subject) => (
            <article
              key={subject.code}
              className={`flex flex-col rounded-sm border bg-surface p-6 transition-colors ${
                subject.featured ? "border-royal/40" : "border-line"
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="rounded-sm bg-royal-soft px-2.5 py-0.5 font-mono text-xs font-semibold text-royal">
                    {subject.code}
                  </span>
                  <span className="rounded-sm border border-line bg-surface-muted px-2 py-0.5 text-[11px] font-medium text-ink-secondary">
                    {subject.type}
                  </span>
                </div>
                <span className="font-mono text-xs font-medium text-gold">
                  {subject.credits} Credits
                </span>
              </div>

              <h3 className="mt-3 font-serif text-xl font-semibold text-ink">
                {subject.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                {subject.summary}
              </p>

              <div className="mt-4 flex flex-wrap gap-1.5 pt-2">
                {subject.topics.map((topic) => (
                  <span
                    key={topic}
                    className="rounded-sm border border-line bg-paper px-2 py-0.5 text-[11px] text-ink-muted"
                  >
                    {topic}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>

        <p className="mt-5 text-xs text-ink-muted">
          Note: Sample semester mapping and credit weights are stored in{" "}
          <code className="font-mono text-ink-secondary">/data/curriculum.ts</code>{" "}
          so departmental editors can keep them aligned with the latest RGSC BHU syllabus PDF.
        </p>
      </section>

      {/* Career Paths */}
      <section className="border-t border-line pt-14">
        <div className="max-w-2xl">
          <p className="inline-flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-royal">
            <Briefcase className="h-3.5 w-3.5" />
            Career Trajectories
          </p>
          <h2 className="mt-1.5 font-serif text-2xl font-semibold text-ink sm:text-3xl">
            Where B.Voc HTM Graduates Build Careers
          </h2>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {CAREER_PATHS.map((path) => (
            <div
              key={path.title}
              className="flex flex-col rounded-sm border border-line bg-surface p-6"
            >
              <h3 className="font-serif text-xl font-semibold text-ink">{path.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                {path.description}
              </p>
              <ul className="mt-4 space-y-1.5 border-t border-line pt-4 text-xs text-ink-secondary">
                {path.roles.map((role) => (
                  <li key={role} className="flex items-center gap-2">
                    <span className="h-1 w-1 rounded-full bg-gold" />
                    {role}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
