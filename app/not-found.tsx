import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="container-portal py-24 text-center">
      <p className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-gold">
        Error 404
      </p>
      <h1 className="mt-3 font-serif text-4xl font-semibold text-ink">
        Page Not Found
      </h1>
      <p className="mx-auto mt-3 max-w-md text-sm text-ink-secondary">
        The academic resource or page you requested could not be located. Return to the main portal to browse courses, documents, or study materials.
      </p>
      <Link
        href="/"
        className="mt-6 inline-flex items-center gap-2 rounded-sm bg-royal px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-royal-hover"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Home
      </Link>
    </section>
  );
}
