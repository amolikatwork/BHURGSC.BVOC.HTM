"use client";

import { AlertCircle, CheckCircle2, Loader2, Send } from "lucide-react";
import { useState, type FormEvent } from "react";
import { SITE_CONFIG } from "@/data/site";

const CATEGORIES = [
  "Admissions & Program Query",
  "Study Material / Documents",
  "Internships & Placements",
  "Tourism Society & Events",
  "Alumni Network",
  "General Enquiry",
];

type SubmitState = "idle" | "submitting" | "success" | "demo" | "error";

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [category, setCategory] = useState(CATEGORIES[0]);
  const [message, setMessage] = useState("");
  const [state, setState] = useState<SubmitState>("idle");
  const [feedback, setFeedback] = useState("");

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setState("error");
      setFeedback("Please fill in your name, email address, and message.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setState("error");
      setFeedback("Please enter a valid email address.");
      return;
    }

    const { provider, web3formsAccessKey, web3formsEndpoint, formspreeEndpoint } =
      SITE_CONFIG.contactForm;

    const isPlaceholderKey =
      (provider === "web3forms" && web3formsAccessKey.startsWith("YOUR_")) ||
      (provider === "formspree" && formspreeEndpoint.includes("YOUR_FORM_ID"));

    setState("submitting");
    setFeedback("");

    if (isPlaceholderKey) {
      // Graceful preview mode when no live API key has been configured yet
      await new Promise((r) => setTimeout(r, 450));
      setState("demo");
      setFeedback(
        `Form validated cleanly! Add your live ${
          provider === "web3forms" ? "Web3Forms access key" : "Formspree endpoint"
        } inside /data/site.ts to deliver messages directly to your inbox.`
      );
      setName("");
      setEmail("");
      setMessage("");
      return;
    }

    try {
      const response =
        provider === "web3forms"
          ? await fetch(web3formsEndpoint, {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
                Accept: "application/json",
              },
              body: JSON.stringify({
                access_key: web3formsAccessKey,
                subject: `[B.Voc HTM Portal] ${category}`,
                from_name: name.trim(),
                name: name.trim(),
                email: email.trim(),
                category,
                message: message.trim(),
              }),
            })
          : await fetch(formspreeEndpoint, {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
                Accept: "application/json",
              },
              body: JSON.stringify({
                name: name.trim(),
                email: email.trim(),
                category,
                message: message.trim(),
              }),
            });

      if (!response.ok) {
        throw new Error("Request failed");
      }

      setState("success");
      setFeedback("Your message has been sent. The departmental office will respond shortly.");
      setName("");
      setEmail("");
      setMessage("");
    } catch {
      setState("error");
      setFeedback(
        `Could not send message right now. Please email us directly at ${SITE_CONFIG.email}.`
      );
    }
  };

  return (
    <div className="rounded-sm border border-line bg-surface p-6 sm:p-8">
      <p className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-royal">
        Direct Enquiry
      </p>
      <h2 className="mt-1.5 font-serif text-2xl font-semibold text-ink">
        Send a Message
      </h2>
      <p className="mt-1.5 text-sm text-ink-secondary">
        Wired for <strong>Web3Forms</strong> or <strong>Formspree</strong> — configure your key in{" "}
        <code className="font-mono text-xs text-ink">/data/site.ts</code>.
      </p>

      <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="contact-name" className="block text-xs font-semibold uppercase tracking-wider text-ink-secondary">
              Full Name
            </label>
            <input
              id="contact-name"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
              className="mt-1.5 w-full rounded-sm border border-line-strong bg-paper px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted focus:border-royal focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="contact-email" className="block text-xs font-semibold uppercase tracking-wider text-ink-secondary">
              Email Address
            </label>
            <input
              id="contact-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="mt-1.5 w-full rounded-sm border border-line-strong bg-paper px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted focus:border-royal focus:outline-none"
            />
          </div>
        </div>

        <div>
          <label htmlFor="contact-category" className="block text-xs font-semibold uppercase tracking-wider text-ink-secondary">
            Category
          </label>
          <select
            id="contact-category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="mt-1.5 w-full rounded-sm border border-line-strong bg-paper px-3.5 py-2.5 text-sm text-ink focus:border-royal focus:outline-none"
          >
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="contact-message" className="block text-xs font-semibold uppercase tracking-wider text-ink-secondary">
            Message
          </label>
          <textarea
            id="contact-message"
            required
            rows={5}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Write your question regarding courses, field tours, internships, documents, or alumni outreach..."
            className="mt-1.5 w-full resize-y rounded-sm border border-line-strong bg-paper px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted focus:border-royal focus:outline-none"
          />
        </div>

        {state === "success" && (
          <div className="flex items-start gap-2.5 rounded-sm border border-emerald-200 bg-emerald-50 p-3.5 text-xs text-emerald-900">
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" />
            <span>{feedback}</span>
          </div>
        )}

        {state === "demo" && (
          <div className="flex items-start gap-2.5 rounded-sm border border-amber-200 bg-amber-50 p-3.5 text-xs text-amber-900">
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
            <span>{feedback}</span>
          </div>
        )}

        {state === "error" && (
          <div className="flex items-start gap-2.5 rounded-sm border border-rose-200 bg-rose-50 p-3.5 text-xs text-rose-900">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-700" />
            <span>{feedback}</span>
          </div>
        )}

        <button
          type="submit"
          disabled={state === "submitting"}
          className="inline-flex w-full items-center justify-center gap-2 rounded-sm bg-royal px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-royal-hover disabled:opacity-60 sm:w-auto"
        >
          {state === "submitting" ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Sending...
            </>
          ) : (
            <>
              <Send className="h-4 w-4" />
              Send Message
            </>
          )}
        </button>
      </form>
    </div>
  );
}
