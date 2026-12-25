import Link from "next/link";
import { ArrowUpRight, Instagram, Linkedin, Mail, MapPin, Youtube } from "lucide-react";
import { ALL_ROUTES, SITE_CONFIG } from "@/data/site";

export function Footer() {
  const academicLinks = ALL_ROUTES.slice(0, 5);
  const communityLinks = ALL_ROUTES.slice(5);

  return (
    <footer className="border-t border-line bg-surface text-ink">
      <div className="container-portal py-12">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Campus Identity */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <span className="flex h-8 w-8 items-center justify-center rounded-sm bg-royal text-white">
                <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden="true">
                  <path
                    d="M4 19h16M6 19V9l6-4 6 4v10M10 19v-5h4v5"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <circle cx="12" cy="9.5" r="1.15" fill="#fbbf24" />
                </svg>
              </span>
              <div>
                <p className="font-serif text-lg font-semibold leading-none text-ink">
                  {SITE_CONFIG.programName}
                </p>
                <p className="mt-1 text-xs uppercase tracking-wider text-ink-muted">
                  {SITE_CONFIG.campusName} · BHU
                </p>
              </div>
            </div>

            <div className="mt-5 space-y-2 text-sm text-ink-secondary">
              <p className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                <span>
                  {SITE_CONFIG.address.line2}
                  <br />
                  {SITE_CONFIG.address.line3}
                </span>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="h-4 w-4 shrink-0 text-royal" aria-hidden="true" />
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="hover:text-royal hover:underline"
                >
                  {SITE_CONFIG.email}
                </a>
              </p>
            </div>

            <div className="mt-5 flex items-center gap-2">
              <a
                href={SITE_CONFIG.social.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-9 w-9 items-center justify-center rounded-sm border border-line text-ink-secondary transition-colors hover:border-royal hover:text-royal"
                aria-label="YouTube"
              >
                <Youtube className="h-4 w-4" />
              </a>
              <a
                href={SITE_CONFIG.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-9 w-9 items-center justify-center rounded-sm border border-line text-ink-secondary transition-colors hover:border-royal hover:text-royal"
                aria-label="Instagram"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href={SITE_CONFIG.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-9 w-9 items-center justify-center rounded-sm border border-line text-ink-secondary transition-colors hover:border-royal hover:text-royal"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-4 w-4" />
              </a>
              <a
                href={SITE_CONFIG.social.universitySite}
                target="_blank"
                rel="noopener noreferrer"
                className="ml-1 inline-flex items-center gap-1 rounded-sm border border-line px-3 py-2 text-xs font-medium text-ink-secondary transition-colors hover:border-royal hover:text-royal"
              >
                RGSC BHU Portal
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          {/* Academic Links */}
          <div className="md:col-span-3 md:col-start-7">
            <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-muted">
              Academics
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {academicLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-ink-secondary transition-colors hover:text-royal"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Community & Resources */}
          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-muted">
              Community &amp; Info
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {communityLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-ink-secondary transition-colors hover:text-royal"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col justify-between gap-3 border-t border-line pt-6 text-xs text-ink-muted sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} B.Voc in Hospitality &amp; Tourism Management, RGSC, Banaras Hindu University.
          </p>
          <p className="font-mono">
            <Link href="/admin/alumni" className="hover:text-royal hover:underline">
              Admin Portal
            </Link>
            {" · "}
            Student &amp; Departmental Academic Portal
          </p>
        </div>
      </div>
    </footer>
  );
}
