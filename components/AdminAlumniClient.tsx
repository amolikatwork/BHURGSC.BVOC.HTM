"use client";

import Link from "next/link";
import {
  ArrowLeft,
  CheckCircle2,
  Clock,
  Loader2,
  Lock,
  LogOut,
  Plus,
  ShieldCheck,
  Trash2,
  XCircle,
} from "lucide-react";
import { useEffect, useMemo, useState, type FormEvent } from "react";
import { BASE_ALUMNI, PASSING_YEARS } from "@/data/alumni";

interface AdminAccountRow {
  id: string;
  alumniId: string;
  alumniName: string;
  passingYear: string;
  batch: string;
  email?: string;
  phone?: string;
  verificationNote?: string;
  status: "pending" | "approved" | "rejected";
  requestedAt: string;
  reviewedAt?: string;
  reviewedBy?: string;
}

interface PreApprovedRow {
  id: string;
  alumniId: string;
  alumniName: string;
  passingYear: string;
  email?: string;
  phone?: string;
  addedAt: string;
}

interface AdminStats {
  pending: number;
  approved: number;
  rejected: number;
  updatedProfiles: number;
}

export function AdminAlumniClient() {
  const [checking, setChecking] = useState(true);
  const [authenticated, setAuthenticated] = useState(false);

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loginBusy, setLoginBusy] = useState(false);
  const [loginError, setLoginError] = useState("");

  const [accounts, setAccounts] = useState<AdminAccountRow[]>([]);
  const [preApproved, setPreApproved] = useState<PreApprovedRow[]>([]);
  const [stats, setStats] = useState<AdminStats>({
    pending: 0,
    approved: 0,
    rejected: 0,
    updatedProfiles: 0,
  });
  const [statusFilter, setStatusFilter] = useState<
    "pending" | "approved" | "rejected" | "all"
  >("pending");
  const [actionBusyId, setActionBusyId] = useState<string | null>(null);

  // Pre-approve form
  const [preYear, setPreYear] = useState("2025");
  const [preAlumniId, setPreAlumniId] = useState("");
  const [preEmail, setPreEmail] = useState("");
  const [prePhone, setPrePhone] = useState("");
  const [preBusy, setPreBusy] = useState(false);
  const [preMessage, setPreMessage] = useState("");

  const loadDashboard = async () => {
    const res = await fetch("/api/admin/alumni-requests", { cache: "no-store" });
    if (res.status === 401) {
      setAuthenticated(false);
      return;
    }
    if (res.ok) {
      const data = (await res.json()) as {
        accounts: AdminAccountRow[];
        preApproved: PreApprovedRow[];
        stats: AdminStats;
      };
      setAccounts(data.accounts);
      setPreApproved(data.preApproved);
      setStats(data.stats);
      setAuthenticated(true);
    }
  };

  useEffect(() => {
    let active = true;
    async function init() {
      try {
        const res = await fetch("/api/admin/auth", { cache: "no-store" });
        const data = (await res.json()) as { authenticated: boolean };
        if (active && data.authenticated) {
          await loadDashboard();
        }
      } finally {
        if (active) setChecking(false);
      }
    }
    init();
    return () => {
      active = false;
    };
  }, []);

  const handleLogin = async (e: FormEvent) => {
    e.preventDefault();
    setLoginError("");
    setLoginBusy(true);
    try {
      const res = await fetch("/api/admin/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });
      const data = (await res.json()) as { error?: string; authenticated?: boolean };
      if (!res.ok || !data.authenticated) {
        setLoginError(data.error ?? "Invalid admin credentials.");
        return;
      }
      setPassword("");
      await loadDashboard();
    } finally {
      setLoginBusy(false);
    }
  };

  const handleLogout = async () => {
    await fetch("/api/admin/auth", { method: "DELETE" });
    setAuthenticated(false);
  };

  const handleStatusChange = async (
    accountId: string,
    status: "approved" | "rejected" | "pending"
  ) => {
    setActionBusyId(accountId);
    try {
      const res = await fetch("/api/admin/alumni-requests", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ accountId, status }),
      });
      if (res.ok) {
        await loadDashboard();
      }
    } finally {
      setActionBusyId(null);
    }
  };

  const handlePreApprove = async (e: FormEvent) => {
    e.preventDefault();
    setPreMessage("");
    setPreBusy(true);
    try {
      const res = await fetch("/api/admin/alumni-requests", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          alumniId: preAlumniId,
          email: preEmail,
          phone: prePhone,
        }),
      });
      const data = (await res.json()) as { error?: string };
      if (!res.ok) {
        setPreMessage(data.error ?? "Could not add pre-approved contact.");
        return;
      }
      setPreEmail("");
      setPrePhone("");
      setPreMessage("Contact pre-approved. Matching alumni can register & edit immediately.");
      await loadDashboard();
    } finally {
      setPreBusy(false);
    }
  };

  const handleRemovePreApproved = async (id: string) => {
    await fetch(`/api/admin/alumni-requests?preApprovedId=${encodeURIComponent(id)}`, {
      method: "DELETE",
    });
    await loadDashboard();
  };

  const preCandidates = useMemo(
    () =>
      BASE_ALUMNI.filter((a) => a.passingYear === preYear).sort((a, b) =>
        a.name.localeCompare(b.name)
      ),
    [preYear]
  );

  const visibleAccounts = useMemo(
    () =>
      accounts.filter((a) =>
        statusFilter === "all" ? true : a.status === statusFilter
      ),
    [accounts, statusFilter]
  );

  if (checking) {
    return (
      <div className="container-portal flex items-center gap-2 py-20 text-sm text-ink-muted">
        <Loader2 className="h-4 w-4 animate-spin" />
        Checking admin session...
      </div>
    );
  }

  if (!authenticated) {
    return (
      <div className="container-portal py-14">
        <div className="mx-auto max-w-md rounded-sm border border-line bg-surface p-6 sm:p-8">
          <div className="flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-royal">
            <Lock className="h-3.5 w-3.5" />
            Department Admin Access
          </div>
          <h2 className="mt-2 font-serif text-2xl font-semibold text-ink">
            Sign In to Alumni Admin Panel
          </h2>
          <p className="mt-1.5 text-xs leading-relaxed text-ink-muted">
            Approve or decline alumni email/mobile verification requests. Set{" "}
            <code className="font-mono">ADMIN_USERNAME</code> and{" "}
            <code className="font-mono">ADMIN_PASSWORD</code> in{" "}
            <code className="font-mono">.env.local</code> for production.
          </p>

          <form onSubmit={handleLogin} className="mt-6 space-y-4">
            <div>
              <label
                htmlFor="admin-user"
                className="block text-xs font-semibold uppercase tracking-wider text-ink-secondary"
              >
                Username
              </label>
              <input
                id="admin-user"
                type="text"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="admin"
                className="mt-1.5 w-full rounded-sm border border-line-strong bg-paper px-3.5 py-2.5 text-sm text-ink focus:border-royal focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="admin-pass"
                className="block text-xs font-semibold uppercase tracking-wider text-ink-secondary"
              >
                Password
              </label>
              <input
                id="admin-pass"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter admin password"
                className="mt-1.5 w-full rounded-sm border border-line-strong bg-paper px-3.5 py-2.5 text-sm text-ink focus:border-royal focus:outline-none"
              />
            </div>

            {loginError && (
              <p className="rounded-sm border border-rose-200 bg-rose-50 p-3 text-xs text-rose-800">
                {loginError}
              </p>
            )}

            <button
              type="submit"
              disabled={loginBusy}
              className="inline-flex w-full items-center justify-center gap-2 rounded-sm bg-royal px-5 py-2.5 text-sm font-medium text-white hover:bg-royal-hover disabled:opacity-60"
            >
              {loginBusy && <Loader2 className="h-4 w-4 animate-spin" />}
              Sign In
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="container-portal space-y-12 py-10 sm:py-12">
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          href="/alumni-batch"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-royal hover:underline"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Alumni Directory
        </Link>
        <button
          type="button"
          onClick={handleLogout}
          className="inline-flex items-center gap-1.5 rounded-sm border border-line-strong bg-surface px-3.5 py-2 text-xs font-medium text-ink hover:border-rose-300 hover:text-rose-700"
        >
          <LogOut className="h-3.5 w-3.5" />
          Sign Out
        </button>
      </div>

      {/* Stats */}
      <section className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <div className="rounded-sm border border-line bg-surface p-5">
          <p className="font-mono text-[11px] uppercase tracking-wider text-amber-700">
            Pending Requests
          </p>
          <p className="mt-2 font-serif text-3xl font-semibold text-ink">
            {stats.pending}
          </p>
        </div>
        <div className="rounded-sm border border-line bg-surface p-5">
          <p className="font-mono text-[11px] uppercase tracking-wider text-emerald-700">
            Approved Accounts
          </p>
          <p className="mt-2 font-serif text-3xl font-semibold text-ink">
            {stats.approved}
          </p>
        </div>
        <div className="rounded-sm border border-line bg-surface p-5">
          <p className="font-mono text-[11px] uppercase tracking-wider text-rose-700">
            Declined
          </p>
          <p className="mt-2 font-serif text-3xl font-semibold text-ink">
            {stats.rejected}
          </p>
        </div>
        <div className="rounded-sm border border-line bg-surface p-5">
          <p className="font-mono text-[11px] uppercase tracking-wider text-royal">
            Published Profiles
          </p>
          <p className="mt-2 font-serif text-3xl font-semibold text-ink">
            {stats.updatedProfiles}
          </p>
        </div>
      </section>

      {/* Account Requests Queue */}
      <section>
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-line pb-4">
          <h2 className="font-serif text-2xl font-semibold text-ink">
            Alumni Account Requests
          </h2>
          <div className="flex flex-wrap gap-2">
            {(["pending", "approved", "rejected", "all"] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setStatusFilter(tab)}
                className={`rounded-sm border px-3 py-1.5 text-xs font-medium capitalize transition-colors ${
                  statusFilter === tab
                    ? "border-royal bg-royal text-white"
                    : "border-line bg-surface text-ink-secondary hover:text-ink"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {visibleAccounts.length > 0 ? (
          <div className="mt-5 divide-y divide-line rounded-sm border border-line bg-surface">
            {visibleAccounts.map((acc) => {
              const busy = actionBusyId === acc.id;
              return (
                <div
                  key={acc.id}
                  className="flex flex-col justify-between gap-4 p-5 md:flex-row md:items-center"
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-[11px]">
                      <span
                        className={`inline-flex items-center gap-1 rounded-sm px-2 py-0.5 font-mono font-semibold uppercase ${
                          acc.status === "approved"
                            ? "bg-emerald-50 text-emerald-700"
                            : acc.status === "rejected"
                              ? "bg-rose-50 text-rose-700"
                              : "bg-amber-50 text-amber-800"
                        }`}
                      >
                        {acc.status === "approved" ? (
                          <CheckCircle2 className="h-3 w-3" />
                        ) : acc.status === "rejected" ? (
                          <XCircle className="h-3 w-3" />
                        ) : (
                          <Clock className="h-3 w-3" />
                        )}
                        {acc.status}
                      </span>
                      <span className="font-mono text-ink-muted">
                        Class of {acc.passingYear}
                      </span>
                      <span className="font-mono text-ink-muted">
                        · Requested {acc.requestedAt.slice(0, 10)}
                      </span>
                    </div>

                    <h3 className="mt-1.5 font-serif text-lg font-semibold text-ink">
                      {acc.alumniName}
                    </h3>
                    <p className="mt-0.5 font-mono text-xs text-royal">
                      {[acc.email, acc.phone].filter(Boolean).join(" · ")}
                    </p>
                    {acc.verificationNote && (
                      <p className="mt-1.5 text-xs text-ink-secondary">
                        Note: {acc.verificationNote}
                      </p>
                    )}
                  </div>

                  <div className="flex shrink-0 flex-wrap items-center gap-2">
                    {acc.status !== "approved" && (
                      <button
                        type="button"
                        disabled={busy}
                        onClick={() => handleStatusChange(acc.id, "approved")}
                        className="inline-flex items-center gap-1.5 rounded-sm bg-emerald-700 px-3.5 py-2 text-xs font-medium text-white hover:bg-emerald-800 disabled:opacity-50"
                      >
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        Approve
                      </button>
                    )}
                    {acc.status !== "rejected" && (
                      <button
                        type="button"
                        disabled={busy}
                        onClick={() => handleStatusChange(acc.id, "rejected")}
                        className="inline-flex items-center gap-1.5 rounded-sm border border-rose-200 bg-rose-50 px-3.5 py-2 text-xs font-medium text-rose-800 hover:bg-rose-100 disabled:opacity-50"
                      >
                        <XCircle className="h-3.5 w-3.5" />
                        {acc.status === "approved" ? "Revoke" : "Decline"}
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="mt-5 rounded-sm border border-dashed border-line-strong bg-surface p-10 text-center text-sm text-ink-muted">
            No {statusFilter === "all" ? "" : statusFilter} account requests found.
          </div>
        )}
      </section>

      {/* Pre-Approve Email or Mobile Number */}
      <section className="rounded-sm border border-line bg-surface p-6">
        <div className="flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-royal">
          <ShieldCheck className="h-3.5 w-3.5" />
          Instant Whitelist
        </div>
        <h2 className="mt-1.5 font-serif text-xl font-semibold text-ink">
          Pre-Approve an Email or Mobile Number
        </h2>
        <p className="mt-1 text-xs text-ink-secondary">
          Pre-approved alumni are automatically verified the moment they register on the Alumni page.
        </p>

        <form onSubmit={handlePreApprove} className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-12">
          <select
            value={preYear}
            onChange={(e) => {
              setPreYear(e.target.value);
              setPreAlumniId("");
            }}
            className="rounded-sm border border-line-strong bg-paper px-3 py-2 text-sm text-ink sm:col-span-2"
          >
            {PASSING_YEARS.map((y) => (
              <option key={y} value={y}>
                {y}
              </option>
            ))}
          </select>

          <select
            required
            value={preAlumniId}
            onChange={(e) => setPreAlumniId(e.target.value)}
            className="rounded-sm border border-line-strong bg-paper px-3 py-2 text-sm text-ink sm:col-span-4"
          >
            <option value="">Select Alumnus</option>
            {preCandidates.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>

          <input
            type="email"
            value={preEmail}
            onChange={(e) => setPreEmail(e.target.value)}
            placeholder="Email (optional)"
            className="rounded-sm border border-line-strong bg-paper px-3 py-2 text-sm text-ink sm:col-span-2"
          />

          <input
            type="tel"
            value={prePhone}
            onChange={(e) => setPrePhone(e.target.value)}
            placeholder="Mobile (optional)"
            className="rounded-sm border border-line-strong bg-paper px-3 py-2 text-sm text-ink sm:col-span-2"
          />

          <button
            type="submit"
            disabled={preBusy}
            className="inline-flex items-center justify-center gap-1 rounded-sm bg-royal px-4 py-2 text-xs font-medium text-white hover:bg-royal-hover sm:col-span-2"
          >
            <Plus className="h-3.5 w-3.5" />
            Pre-Approve
          </button>
        </form>

        {preMessage && (
          <p className="mt-3 text-xs text-emerald-800">{preMessage}</p>
        )}

        {preApproved.length > 0 && (
          <div className="mt-5 divide-y divide-line rounded-sm border border-line">
            {preApproved.map((p) => (
              <div
                key={p.id}
                className="flex items-center justify-between gap-4 px-4 py-2.5 text-xs"
              >
                <div>
                  <span className="font-semibold text-ink">{p.alumniName}</span>{" "}
                  <span className="font-mono text-ink-muted">({p.passingYear})</span>
                  <span className="ml-3 font-mono text-royal">
                    {[p.email, p.phone].filter(Boolean).join(" · ")}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => handleRemovePreApproved(p.id)}
                  className="text-ink-muted hover:text-rose-700"
                  aria-label="Remove pre-approved entry"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
