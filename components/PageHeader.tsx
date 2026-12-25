import Link from "next/link";
import { ChevronRight } from "lucide-react";
import type { ReactNode } from "react";

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  description: string;
  breadcrumb: string;
  action?: ReactNode;
}

export function PageHeader({
  eyebrow,
  title,
  description,
  breadcrumb,
  action,
}: PageHeaderProps) {
  return (
    <section className="border-b border-line bg-surface">
      <div className="container-portal py-10 sm:py-12">
        <nav aria-label="Breadcrumb" className="mb-4 flex items-center gap-1.5 text-xs text-ink-muted">
          <Link href="/" className="hover:text-royal">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
          <span className="font-medium text-ink">{breadcrumb}</span>
        </nav>

        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-3xl">
            <p className="inline-flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-royal">
              <span className="h-px w-6 bg-gold" aria-hidden="true" />
              {eyebrow}
            </p>
            <h1 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
              {title}
            </h1>
            <p className="mt-3 text-[15px] leading-relaxed text-ink-secondary sm:text-base">
              {description}
            </p>
          </div>
          {action && <div className="shrink-0">{action}</div>}
        </div>
      </div>
    </section>
  );
}
