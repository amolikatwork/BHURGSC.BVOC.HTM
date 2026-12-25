import type { Metadata } from "next";
import {
  Clock,
  ExternalLink,
  Instagram,
  Mail,
  MapPin,
  Phone,
  Youtube,
} from "lucide-react";
import { ContactForm } from "@/components/ContactForm";
import { PageHeader } from "@/components/PageHeader";
import { SITE_CONFIG } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact the B.Voc Hospitality and Tourism Management program at Rajiv Gandhi South Campus (RGSC), Banaras Hindu University, Barkachha, Mirzapur.",
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Get in Touch"
        title="Contact & Campus Office"
        description="Reach out for program enquiries, academic documentation, internship coordination, alumni networking, or Tourism Society collaborations."
        breadcrumb="Contact"
      />

      <section className="container-portal py-12">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Column: Details + Embedded Map */}
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-sm border border-line bg-surface p-6">
              <p className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-gold">
                Campus Coordinates
              </p>
              <h2 className="mt-1.5 font-serif text-2xl font-semibold text-ink">
                RGSC, Banaras Hindu University
              </h2>

              <div className="mt-5 space-y-4 text-sm text-ink-secondary">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                  <div>
                    <p className="font-medium text-ink">{SITE_CONFIG.address.line1}</p>
                    <p>{SITE_CONFIG.address.line2}</p>
                    <p>{SITE_CONFIG.address.line3}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Mail className="h-4 w-4 shrink-0 text-royal" />
                  <a
                    href={`mailto:${SITE_CONFIG.email}`}
                    className="hover:text-royal hover:underline"
                  >
                    {SITE_CONFIG.email}
                  </a>
                </div>

                <div className="flex items-center gap-3">
                  <Phone className="h-4 w-4 shrink-0 text-royal" />
                  <span>{SITE_CONFIG.phone}</span>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                  <span>{SITE_CONFIG.officeHours}</span>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-2 border-t border-line pt-5">
                <a
                  href={SITE_CONFIG.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-sm border border-line-strong bg-paper px-3 py-2 text-xs font-medium text-ink hover:border-royal hover:text-royal"
                >
                  <Instagram className="h-3.5 w-3.5 text-gold" />
                  {SITE_CONFIG.social.instagramHandle}
                </a>
                <a
                  href={SITE_CONFIG.social.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-sm border border-line-strong bg-paper px-3 py-2 text-xs font-medium text-ink hover:border-royal hover:text-royal"
                >
                  <Youtube className="h-3.5 w-3.5 text-rose-700" />
                  {SITE_CONFIG.social.youtubeHandle}
                </a>
              </div>
            </div>

            {/* Embedded Google Map */}
            <div className="overflow-hidden rounded-sm border border-line bg-surface">
              <div className="relative isolate aspect-[4/3] w-full overflow-hidden bg-surface-muted [contain:paint]">
                <iframe
                  title="Rajiv Gandhi South Campus BHU Barkachha Map"
                  src={SITE_CONFIG.mapEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="absolute inset-0 h-full w-full border-0"
                />
              </div>
              <div className="flex items-center justify-between border-t border-line px-4 py-3 text-xs">
                <span className="text-ink-muted">Barkachha, Mirzapur · Varanasi Region</span>
                <a
                  href={SITE_CONFIG.mapDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-medium text-royal hover:underline"
                >
                  Directions
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
