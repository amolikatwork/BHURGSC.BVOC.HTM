import type { Metadata } from "next";
import { Clock, GraduationCap, Mail, Sparkles, Users } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import {
  FACULTY_TEAM,
  SOCIETY_CORE,
  SOCIETY_INITIATIVES,
} from "@/data/facultySociety";

export const metadata: Metadata = {
  title: "Tourism Society & Faculty",
  description:
    "Meet the faculty advisors, teaching team, and student core leading the Tourism Society for B.Voc HTM at RGSC, BHU.",
};

export default function SocietyFacultyPage() {
  return (
    <>
      <PageHeader
        eyebrow="People & Governance"
        title="Tourism Society & Faculty"
        description="Faculty advisors guiding academic excellence and industry readiness alongside the student-led Tourism Society driving walks, workshops, publications, and campus events."
        breadcrumb="Society & Faculty"
      />

      <div className="container-portal space-y-16 py-12">
        {/* Faculty Advisors & Teaching Team */}
        <section>
          <div className="border-b border-line pb-5">
            <p className="inline-flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-royal">
              <GraduationCap className="h-3.5 w-3.5" />
              Academic Leadership
            </p>
            <h2 className="mt-1.5 font-serif text-2xl font-semibold text-ink sm:text-3xl">
              Faculty Advisors &amp; Teaching Team
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            {FACULTY_TEAM.map((member) => (
              <article
                key={member.id}
                className="flex flex-col gap-5 rounded-sm border border-line bg-surface p-6 sm:flex-row"
              >
                {/* Monogram Portrait Placeholder */}
                <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-sm border border-royal/20 bg-royal-soft font-serif text-2xl font-semibold text-royal">
                  {member.initials}
                </div>

                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-sm bg-gold-soft px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-gold">
                      {member.roleTag}
                    </span>
                  </div>
                  <h3 className="mt-2 font-serif text-xl font-semibold text-ink">
                    {member.name}
                  </h3>
                  <p className="text-xs font-medium text-ink-muted">
                    {member.designation}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                    {member.bio}
                  </p>

                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {member.specialization.map((spec) => (
                      <span
                        key={spec}
                        className="rounded-sm border border-line bg-paper px-2 py-0.5 text-[11px] text-ink-secondary"
                      >
                        {spec}
                      </span>
                    ))}
                  </div>

                  <div className="mt-4 space-y-1.5 border-t border-line pt-3 text-xs text-ink-secondary">
                    <p className="flex items-center gap-2">
                      <Clock className="h-3.5 w-3.5 text-gold" />
                      <span>Office Hours: {member.officeHours}</span>
                    </p>
                    <p className="flex items-center gap-2">
                      <Mail className="h-3.5 w-3.5 text-royal" />
                      <a
                        href={`mailto:${member.email}`}
                        className="hover:text-royal hover:underline"
                      >
                        {member.email}
                      </a>
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Tourism Society / Student Core */}
        <section className="border-t border-line pt-14">
          <div className="border-b border-line pb-5">
            <p className="inline-flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-gold">
              <Users className="h-3.5 w-3.5" />
              Student Collective
            </p>
            <h2 className="mt-1.5 font-serif text-2xl font-semibold text-ink sm:text-3xl">
              Tourism Society &amp; Student Core
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {SOCIETY_CORE.map((student) => (
              <article
                key={student.id}
                className="flex flex-col rounded-sm border border-line bg-surface p-5"
              >
                <div className="flex items-center gap-3.5">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-sm border border-line-strong bg-surface-muted font-serif text-lg font-semibold text-ink">
                    {student.initials}
                  </div>
                  <div>
                    <h3 className="font-serif text-lg font-semibold leading-snug text-ink">
                      {student.name}
                    </h3>
                    <p className="text-xs font-medium text-royal">{student.role}</p>
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between border-y border-line py-2 text-[11px]">
                  <span className="font-mono text-ink-muted">{student.batch}</span>
                  <span className="font-medium text-gold">{student.focusArea}</span>
                </div>

                <p className="mt-3 text-xs leading-relaxed text-ink-secondary">
                  {student.responsibilities}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* Active Initiatives */}
        <section className="rounded-sm border border-line bg-surface p-6 sm:p-8">
          <p className="inline-flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-royal">
            <Sparkles className="h-3.5 w-3.5" />
            Active Initiatives
          </p>
          <h2 className="mt-2 font-serif text-2xl font-semibold text-ink">
            What the Society Runs Each Semester
          </h2>

          <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {SOCIETY_INITIATIVES.map((init) => (
              <div
                key={init.title}
                className="rounded-sm border border-line bg-paper p-5"
              >
                <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-gold">
                  {init.cadence}
                </span>
                <h3 className="mt-2 font-serif text-lg font-semibold text-ink">
                  {init.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-ink-secondary">
                  {init.description}
                </p>
              </div>
            ))}
          </div>

          <p className="mt-6 text-xs text-ink-muted">
            Replace placeholder faculty and student core entries in{" "}
            <code className="font-mono text-ink-secondary">/data/facultySociety.ts</code>{" "}
            with official RGSC BHU rosters and optional portrait image paths.
          </p>
        </section>
      </div>
    </>
  );
}
