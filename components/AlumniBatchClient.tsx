"use client";

import Link from "next/link";
import {
  ArrowUp,
  Award,
  Briefcase,
  Building2,
  Camera,
  CheckCircle2,
  Clock,
  Edit3,
  Globe,
  GraduationCap,
  Instagram,
  Linkedin,
  Loader2,
  Lock,
  LogOut,
  Mail,
  MapPin,
  RotateCcw,
  Search,
  ShieldCheck,
  Sparkles,
  Store,
  Trash2,
  UserPlus,
  Users,
  XCircle,
} from "lucide-react";
import { useEffect, useMemo, useRef, useState, type ChangeEvent, type FormEvent } from "react";
import {
  ALUMNI_SECTORS,
  ALUMNI_STATUSES,
  BASE_ALUMNI,
  PASSING_YEARS,
  getInitials,
  type AlumniProfileUpdate,
  type AlumniRecord,
  type AlumniSector,
  type AlumniStatus,
} from "@/data/alumni";

interface AuthAccountView {
  id: string;
  alumniId: string;
  alumniName: string;
  passingYear: string;
  batch: string;
  email?: string;
  phone?: string;
  status: "pending" | "approved" | "rejected";
  requestedAt: string;
  reviewedAt?: string;
}

export function AlumniBatchClient({
  initialAlumni,
}: {
  initialAlumni?: AlumniRecord[];
}) {
  const [alumni, setAlumni] = useState<AlumniRecord[]>(
    initialAlumni ?? BASE_ALUMNI.map((a) => ({ ...a }))
  );
  const [yearFilter, setYearFilter] = useState("All Years");
  const [sectorFilter, setSectorFilter] = useState<"All Sectors" | AlumniSector>("All Sectors");
  const [onlyUpdated, setOnlyUpdated] = useState(false);
  const [query, setQuery] = useState("");
  const [visibleLimit, setVisibleLimit] = useState(60);

  // Auth & session state
  const portalRef = useRef<HTMLElement>(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [account, setAccount] = useState<AuthAccountView | null>(null);
  const [authTab, setAuthTab] = useState<"login" | "register">("login");

  // Login form
  const [loginIdentifier, setLoginIdentifier] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [authBusy, setAuthBusy] = useState(false);
  const [authFeedback, setAuthFeedback] = useState<{
    type: "error" | "success";
    text: string;
  } | null>(null);

  // Register / Claim form
  const [isNewAlumnus, setIsNewAlumnus] = useState(false);
  const [pickerYear, setPickerYear] = useState("2025");
  const [selectedId, setSelectedId] = useState("");
  const [newName, setNewName] = useState("");
  const [newPassingYear, setNewPassingYear] = useState("2025");
  const [regEmail, setRegEmail] = useState("");
  const [regPhone, setRegPhone] = useState("");
  const [regPassword, setRegPassword] = useState("");
  const [regNote, setRegNote] = useState("");

  // Rich Profile Editor state (unlocked only when approved)
  const [photoUrl, setPhotoUrl] = useState<string | undefined>(undefined);
  const [photoUploading, setPhotoUploading] = useState(false);
  const [headline, setHeadline] = useState("");
  const [currentStatus, setCurrentStatus] = useState<AlumniStatus | "">("");
  const [designation, setDesignation] = useState("");
  const [organization, setOrganization] = useState("");
  const [previousExperience, setPreviousExperience] = useState("");
  const [sector, setSector] = useState<AlumniSector | "">("");
  const [location, setLocation] = useState("");
  const [country, setCountry] = useState("");
  const [higherStudiesCourse, setHigherStudiesCourse] = useState("");
  const [university, setUniversity] = useState("");
  const [higherStudiesYear, setHigherStudiesYear] = useState("");
  const [businessName, setBusinessName] = useState("");
  const [businessWebsite, setBusinessWebsite] = useState("");
  const [businessDescription, setBusinessDescription] = useState("");
  const [skillsText, setSkillsText] = useState("");
  const [languagesText, setLanguagesText] = useState("");
  const [achievements, setAchievements] = useState("");
  const [linkedinUrl, setLinkedinUrl] = useState("");
  const [instagramUrl, setInstagramUrl] = useState("");
  const [portfolioUrl, setPortfolioUrl] = useState("");
  const [publicEmail, setPublicEmail] = useState("");
  const [openToMentoring, setOpenToMentoring] = useState(false);
  const [openToHiring, setOpenToHiring] = useState(false);
  const [bio, setBio] = useState("");

  const [savingProfile, setSavingProfile] = useState(false);
  const [profileMessage, setProfileMessage] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const hydrateEditor = (p?: AlumniProfileUpdate | null) => {
    setPhotoUrl(p?.photoUrl);
    setHeadline(p?.headline ?? "");
    setCurrentStatus(p?.currentStatus ?? "");
    setDesignation(p?.designation ?? "");
    setOrganization(p?.organization ?? "");
    setPreviousExperience(p?.previousExperience ?? "");
    setSector(p?.sector ?? "");
    setLocation(p?.location ?? "");
    setCountry(p?.country ?? "");
    setHigherStudiesCourse(p?.higherStudiesCourse ?? "");
    setUniversity(p?.university ?? "");
    setHigherStudiesYear(p?.higherStudiesYear ?? "");
    setBusinessName(p?.businessName ?? "");
    setBusinessWebsite(p?.businessWebsite ?? "");
    setBusinessDescription(p?.businessDescription ?? "");
    setSkillsText(p?.skills?.join(", ") ?? "");
    setLanguagesText(p?.languages?.join(", ") ?? "");
    setAchievements(p?.achievements ?? "");
    setLinkedinUrl(p?.linkedinUrl ?? "");
    setInstagramUrl(p?.instagramUrl ?? "");
    setPortfolioUrl(p?.portfolioUrl ?? "");
    setPublicEmail(p?.publicEmail ?? "");
    setOpenToMentoring(Boolean(p?.openToMentoring));
    setOpenToHiring(Boolean(p?.openToHiring));
    setBio(p?.bio ?? "");
  };

  useEffect(() => {
    let active = true;
    async function load() {
      try {
        const [dirRes, meRes] = await Promise.all([
          fetch("/api/alumni", { cache: "no-store" }),
          fetch("/api/alumni/auth/me", { cache: "no-store" }),
        ]);
        if (dirRes.ok) {
          const dirData = (await dirRes.json()) as { alumni?: AlumniRecord[] };
          if (active && Array.isArray(dirData.alumni)) {
            setAlumni(dirData.alumni);
          }
        }
        if (meRes.ok) {
          const meData = (await meRes.json()) as {
            authenticated: boolean;
            account: AuthAccountView | null;
            profile: AlumniProfileUpdate | null;
          };
          if (active) {
            setAccount(meData.account);
            hydrateEditor(meData.profile);
          }
        }
      } finally {
        if (active) setAuthLoading(false);
      }
    }
    load();
    return () => {
      active = false;
    };
  }, []);

  const yearOptions = useMemo(() => {
    const found = new Set<string>(PASSING_YEARS);
    for (const a of alumni) found.add(a.passingYear);
    return Array.from(found).sort((a, b) => {
      if (a === "Unlisted") return 1;
      if (b === "Unlisted") return -1;
      return Number(b) - Number(a);
    });
  }, [alumni]);

  const yearCounts = useMemo(() => {
    const counts: Record<string, number> = { "All Years": alumni.length };
    for (const a of alumni) {
      counts[a.passingYear] = (counts[a.passingYear] ?? 0) + 1;
    }
    return counts;
  }, [alumni]);

  const updatedCount = useMemo(
    () => alumni.filter((a) => Boolean(a.profile)).length,
    [alumni]
  );

  const pickerCandidates = useMemo(() => {
    const list = alumni
      .filter((a) => a.passingYear === pickerYear)
      .sort((a, b) => a.name.localeCompare(b.name));

    const nameTotals: Record<string, number> = {};
    for (const item of list) {
      const k = item.name.toLowerCase();
      nameTotals[k] = (nameTotals[k] ?? 0) + 1;
    }
    const nameSeen: Record<string, number> = {};
    return list.map((item) => {
      const k = item.name.toLowerCase();
      if (nameTotals[k] > 1) {
        nameSeen[k] = (nameSeen[k] ?? 0) + 1;
        return { ...item, displayLabel: `${item.name} (#${nameSeen[k]})` };
      }
      return { ...item, displayLabel: item.name };
    });
  }, [alumni, pickerYear]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return alumni.filter((person) => {
      if (yearFilter !== "All Years" && person.passingYear !== yearFilter) return false;
      if (onlyUpdated && !person.profile) return false;
      if (sectorFilter !== "All Sectors" && person.profile?.sector !== sectorFilter) {
        return false;
      }
      if (q) {
        const hay = [
          person.name,
          person.passingYear,
          person.batch,
          person.profile?.headline,
          person.profile?.designation,
          person.profile?.organization,
          person.profile?.location,
          person.profile?.sector,
          person.profile?.university,
          person.profile?.businessName,
          person.profile?.skills?.join(" "),
        ]
          .filter(Boolean)
          .join(" ")
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [alumni, yearFilter, sectorFilter, onlyUpdated, query]);

  const displayed = filtered.slice(0, visibleLimit);
  const hasFilters =
    yearFilter !== "All Years" ||
    sectorFilter !== "All Sectors" ||
    onlyUpdated ||
    query.trim() !== "";

  const handleCardEditClick = (person: AlumniRecord) => {
    setAuthFeedback(null);
    setProfileMessage(null);
    if (!account) {
      setAuthTab("register");
      setIsNewAlumnus(false);
      setPickerYear(person.passingYear);
      setSelectedId(person.id);
    }
    portalRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleLogin = async (e: FormEvent) => {
    e.preventDefault();
    setAuthFeedback(null);
    setAuthBusy(true);
    try {
      const res = await fetch("/api/alumni/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          identifier: loginIdentifier,
          password: loginPassword,
        }),
      });
      const data = (await res.json()) as {
        error?: string;
        account?: AuthAccountView;
      };
      if (!res.ok || !data.account) {
        setAuthFeedback({
          type: "error",
          text: data.error ?? "Sign in failed.",
        });
        return;
      }
      setAccount(data.account);
      setLoginPassword("");
      const meRes = await fetch("/api/alumni/auth/me", { cache: "no-store" });
      if (meRes.ok) {
        const meData = (await meRes.json()) as {
          profile: AlumniProfileUpdate | null;
        };
        hydrateEditor(meData.profile);
      }
    } catch {
      setAuthFeedback({ type: "error", text: "Network error while signing in." });
    } finally {
      setAuthBusy(false);
    }
  };

  const handleRegister = async (e: FormEvent) => {
    e.preventDefault();
    setAuthFeedback(null);
    setAuthBusy(true);
    try {
      const res = await fetch("/api/alumni/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          isNew: isNewAlumnus,
          alumniId: isNewAlumnus ? undefined : selectedId,
          name: isNewAlumnus ? newName : undefined,
          passingYear: isNewAlumnus ? newPassingYear : undefined,
          email: regEmail,
          phone: regPhone,
          password: regPassword,
          verificationNote: regNote,
        }),
      });
      const data = (await res.json()) as {
        error?: string;
        account?: AuthAccountView;
        message?: string;
      };
      if (!res.ok || !data.account) {
        setAuthFeedback({
          type: "error",
          text: data.error ?? "Could not submit account request.",
        });
        return;
      }
      setAccount(data.account);
      setRegPassword("");
      setAuthFeedback({
        type: "success",
        text: data.message ?? "Account request submitted.",
      });
      const dirRes = await fetch("/api/alumni", { cache: "no-store" });
      if (dirRes.ok) {
        const dirData = (await dirRes.json()) as { alumni?: AlumniRecord[] };
        if (Array.isArray(dirData.alumni)) setAlumni(dirData.alumni);
      }
    } catch {
      setAuthFeedback({ type: "error", text: "Network error while submitting request." });
    } finally {
      setAuthBusy(false);
    }
  };

  const handleLogout = async () => {
    await fetch("/api/alumni/auth/logout", { method: "POST" });
    setAccount(null);
    hydrateEditor(null);
    setAuthFeedback(null);
    setProfileMessage(null);
  };

  const handlePhotoUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setProfileMessage(null);
    setPhotoUploading(true);
    try {
      const fd = new FormData();
      fd.append("photo", file);
      const res = await fetch("/api/alumni/photo", {
        method: "POST",
        body: fd,
      });
      const data = (await res.json()) as { error?: string; photoUrl?: string };
      if (!res.ok || !data.photoUrl) {
        setProfileMessage({
          type: "error",
          text: data.error ?? "Photo upload failed.",
        });
        return;
      }
      setPhotoUrl(data.photoUrl);
      setAlumni((prev) =>
        prev.map((a) =>
          a.id === account?.alumniId
            ? {
                ...a,
                profile: {
                  ...a.profile,
                  photoUrl: data.photoUrl,
                  updatedAt: new Date().toISOString().slice(0, 10),
                },
              }
            : a
        )
      );
      setProfileMessage({
        type: "success",
        text: "Profile photo uploaded and saved.",
      });
    } catch {
      setProfileMessage({ type: "error", text: "Network error uploading photo." });
    } finally {
      setPhotoUploading(false);
      e.target.value = "";
    }
  };

  const handleRemovePhoto = async () => {
    setPhotoUploading(true);
    setProfileMessage(null);
    try {
      const res = await fetch("/api/alumni/photo", { method: "DELETE" });
      if (res.ok) {
        setPhotoUrl(undefined);
        setAlumni((prev) =>
          prev.map((a) =>
            a.id === account?.alumniId && a.profile
              ? { ...a, profile: { ...a.profile, photoUrl: undefined } }
              : a
          )
        );
        setProfileMessage({ type: "success", text: "Profile photo removed." });
      }
    } finally {
      setPhotoUploading(false);
    }
  };

  const handleSaveProfile = async (e: FormEvent) => {
    e.preventDefault();
    setProfileMessage(null);
    setSavingProfile(true);
    try {
      const res = await fetch("/api/alumni", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          headline,
          currentStatus: currentStatus || undefined,
          designation,
          organization,
          previousExperience,
          sector: sector || undefined,
          location,
          country,
          higherStudiesCourse,
          university,
          higherStudiesYear,
          businessName,
          businessWebsite,
          businessDescription,
          skills: skillsText,
          languages: languagesText,
          achievements,
          linkedinUrl,
          instagramUrl,
          portfolioUrl,
          publicEmail,
          openToMentoring,
          openToHiring,
          bio,
        }),
      });
      const data = (await res.json()) as {
        error?: string;
        alumni?: AlumniRecord[];
      };
      if (!res.ok) {
        setProfileMessage({
          type: "error",
          text: data.error ?? "Could not save profile.",
        });
        return;
      }
      if (Array.isArray(data.alumni)) {
        setAlumni(data.alumni);
      }
      setProfileMessage({
        type: "success",
        text: "Your profile has been saved and published to the directory above.",
      });
    } catch {
      setProfileMessage({ type: "error", text: "Network error saving profile." });
    } finally {
      setSavingProfile(false);
    }
  };

  return (
    <div className="container-portal space-y-16 py-10 sm:py-12">
      {/* Compact Summary Strip */}
      <section className="grid grid-cols-1 divide-y divide-line rounded-sm border border-line bg-surface sm:grid-cols-3 sm:divide-x sm:divide-y-0">
        <div className="flex items-center gap-3.5 p-5">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm bg-royal-soft text-royal">
            <Users className="h-4.5 w-4.5" />
          </span>
          <div>
            <p className="font-serif text-2xl font-semibold text-ink">{alumni.length}</p>
            <p className="text-xs text-ink-muted">Total B.Voc HTM Alumni Listed</p>
          </div>
        </div>
        <div className="flex items-center gap-3.5 p-5">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm bg-gold-soft text-gold">
            <GraduationCap className="h-4.5 w-4.5" />
          </span>
          <div>
            <p className="font-serif text-2xl font-semibold text-ink">2018 – 2025</p>
            <p className="text-xs text-ink-muted">Passing Years Covered (8 Batches)</p>
          </div>
        </div>
        <div className="flex items-center gap-3.5 p-5">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm bg-emerald-50 text-emerald-700">
            <Sparkles className="h-4.5 w-4.5" />
          </span>
          <div>
            <p className="font-serif text-2xl font-semibold text-ink">{updatedCount}</p>
            <p className="text-xs text-ink-muted">Verified &amp; Updated Profiles</p>
          </div>
        </div>
      </section>

      {/* Directory Controls & Cards */}
      <section id="directory" className="scroll-mt-24">
        <div
          className="flex flex-wrap gap-2 border-b border-line pb-5"
          role="tablist"
          aria-label="Filter alumni by passing year"
        >
          {["All Years", ...yearOptions].map((yr) => {
            const active = yearFilter === yr;
            const count = yearCounts[yr] ?? 0;
            return (
              <button
                key={yr}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setYearFilter(yr);
                  setVisibleLimit(60);
                }}
                className={`inline-flex items-center gap-1.5 rounded-sm border px-3 py-1.5 text-xs font-medium transition-colors sm:text-[13px] ${
                  active
                    ? "border-royal bg-royal text-white"
                    : "border-line bg-surface text-ink-secondary hover:border-line-strong hover:text-ink"
                }`}
              >
                <span>{yr === "All Years" || yr === "Unlisted" ? yr : `Class of ${yr}`}</span>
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

        {/* Search + Sector + Updated Toggle */}
        <div className="mt-5 grid grid-cols-1 gap-3 rounded-sm border border-line bg-surface p-4 lg:grid-cols-12">
          <div className="relative lg:col-span-5">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" />
            <input
              type="search"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setVisibleLimit(60);
              }}
              placeholder="Search by name, passing year, company, skill, or city..."
              className="w-full rounded-sm border border-line bg-paper py-2 pl-9 pr-3 text-sm text-ink placeholder:text-ink-muted focus:border-royal focus:outline-none"
            />
          </div>

          <select
            aria-label="Filter by industry sector"
            value={sectorFilter}
            onChange={(e) =>
              setSectorFilter(e.target.value as "All Sectors" | AlumniSector)
            }
            className="rounded-sm border border-line bg-paper px-3 py-2 text-sm text-ink focus:border-royal focus:outline-none lg:col-span-3"
          >
            <option value="All Sectors">All Sectors (Updated Profiles)</option>
            {ALUMNI_SECTORS.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={() => setOnlyUpdated((v) => !v)}
            className={`inline-flex items-center justify-center gap-1.5 rounded-sm border px-3 py-2 text-xs font-medium transition-colors lg:col-span-3 ${
              onlyUpdated
                ? "border-gold bg-gold-soft text-gold"
                : "border-line bg-paper text-ink-secondary hover:border-line-strong hover:text-ink"
            }`}
          >
            <Sparkles className="h-3.5 w-3.5" />
            {onlyUpdated ? "Showing Updated Only" : "Updated Profiles Only"}
          </button>

          <button
            type="button"
            onClick={() => {
              setYearFilter("All Years");
              setSectorFilter("All Sectors");
              setOnlyUpdated(false);
              setQuery("");
              setVisibleLimit(60);
            }}
            disabled={!hasFilters}
            className="inline-flex items-center justify-center gap-1 rounded-sm border border-line bg-surface-muted px-3 py-2 text-xs font-medium text-ink-secondary hover:text-ink disabled:cursor-not-allowed disabled:opacity-45 lg:col-span-1"
            title="Reset filters"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span className="lg:hidden">Reset</span>
          </button>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs text-ink-muted">
          <span className="font-mono">
            Showing {displayed.length} of {filtered.length} matching alumni
          </span>
          <span>
            Profiles can only be edited after Admin approves your email or mobile number.
          </span>
        </div>

        {/* Alumni Cards Grid */}
        {displayed.length > 0 ? (
          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {displayed.map((person) => {
              const p = person.profile;
              const isMine = account?.alumniId === person.id;
              return (
                <article
                  key={person.id}
                  className={`flex flex-col rounded-sm border bg-surface p-4 transition-colors ${
                    p ? "border-royal/35" : "border-line hover:border-line-strong"
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex min-w-0 items-center gap-3">
                      {p?.photoUrl ? (
                        <img
                          src={p.photoUrl}
                          alt={person.name}
                          className="h-12 w-12 shrink-0 rounded-sm border border-line object-cover"
                        />
                      ) : (
                        <div
                          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-sm border font-serif text-sm font-semibold ${
                            p
                              ? "border-royal/25 bg-royal-soft text-royal"
                              : "border-line bg-surface-muted text-ink-secondary"
                          }`}
                        >
                          {getInitials(person.name)}
                        </div>
                      )}
                      <div className="min-w-0">
                        <h3 className="truncate font-serif text-[17px] font-semibold leading-snug text-ink">
                          {person.name}
                        </h3>
                        <p className="font-mono text-[11px] text-ink-muted">
                          {person.passingYear === "Unlisted"
                            ? "Passing Year Unlisted"
                            : `Passed Out · ${person.passingYear}`}
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleCardEditClick(person)}
                      className="inline-flex shrink-0 items-center gap-1 rounded-sm border border-line bg-paper px-2 py-1 text-[11px] font-medium text-ink-muted transition-colors hover:border-royal hover:text-royal"
                    >
                      {isMine ? (
                        <Edit3 className="h-3 w-3 text-royal" />
                      ) : (
                        <Lock className="h-3 w-3" />
                      )}
                      <span>{isMine ? "Edit" : "Claim / Edit"}</span>
                    </button>
                  </div>

                  {p && (
                    <div className="mt-3.5 space-y-2 border-t border-line pt-3 text-xs">
                      {p.headline && (
                        <p className="font-medium text-ink">{p.headline}</p>
                      )}

                      <div className="flex flex-wrap items-center gap-1.5">
                        {p.currentStatus && (
                          <span className="rounded-sm bg-royal-soft px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wide text-royal">
                            {p.currentStatus}
                          </span>
                        )}
                        {p.sector && (
                          <span className="rounded-sm bg-gold-soft px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wide text-gold">
                            {p.sector}
                          </span>
                        )}
                        {p.openToMentoring && (
                          <span className="rounded-sm bg-emerald-50 px-2 py-0.5 font-mono text-[10px] font-medium text-emerald-700">
                            Mentoring
                          </span>
                        )}
                        {p.openToHiring && (
                          <span className="rounded-sm bg-indigo-50 px-2 py-0.5 font-mono text-[10px] font-medium text-indigo-700">
                            Hiring / Referrals
                          </span>
                        )}
                      </div>

                      {(p.designation || p.organization) && (
                        <p className="flex items-start gap-1.5 text-ink-secondary">
                          <Briefcase className="mt-0.5 h-3.5 w-3.5 shrink-0 text-royal" />
                          <span>
                            {p.designation && (
                              <span className="font-medium text-ink">{p.designation}</span>
                            )}
                            {p.designation && p.organization && " · "}
                            {p.organization}
                          </span>
                        </p>
                      )}

                      {(p.higherStudiesCourse || p.university) && (
                        <p className="flex items-start gap-1.5 text-ink-secondary">
                          <GraduationCap className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold" />
                          <span>
                            {p.higherStudiesCourse}
                            {p.higherStudiesCourse && p.university && " · "}
                            {p.university}
                            {p.higherStudiesYear ? ` (${p.higherStudiesYear})` : ""}
                          </span>
                        </p>
                      )}

                      {p.businessName && (
                        <p className="flex items-start gap-1.5 text-ink-secondary">
                          <Store className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold" />
                          <span>{p.businessName}</span>
                        </p>
                      )}

                      {(p.location || p.country) && (
                        <p className="flex items-center gap-1.5 text-ink-muted">
                          <MapPin className="h-3.5 w-3.5 shrink-0" />
                          <span>
                            {[p.location, p.country].filter(Boolean).join(", ")}
                          </span>
                        </p>
                      )}

                      {p.achievements && (
                        <p className="flex items-start gap-1.5 text-ink-secondary">
                          <Award className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold" />
                          <span>{p.achievements}</span>
                        </p>
                      )}

                      {p.bio && (
                        <p className="leading-relaxed text-ink-secondary">{p.bio}</p>
                      )}

                      {p.skills && p.skills.length > 0 && (
                        <div className="flex flex-wrap gap-1 pt-0.5">
                          {p.skills.slice(0, 6).map((skill) => (
                            <span
                              key={skill}
                              className="rounded-sm border border-line bg-paper px-1.5 py-0.5 text-[10px] text-ink-muted"
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      )}

                      <div className="flex flex-wrap items-center justify-between gap-2 pt-1.5">
                        <div className="flex items-center gap-2.5">
                          {p.linkedinUrl && (
                            <a
                              href={p.linkedinUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 font-medium text-royal hover:underline"
                            >
                              <Linkedin className="h-3.5 w-3.5" />
                              LinkedIn
                            </a>
                          )}
                          {p.instagramUrl && (
                            <a
                              href={p.instagramUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 text-ink-secondary hover:text-royal"
                              aria-label="Instagram"
                            >
                              <Instagram className="h-3.5 w-3.5" />
                            </a>
                          )}
                          {p.portfolioUrl && (
                            <a
                              href={p.portfolioUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 text-ink-secondary hover:text-royal"
                              aria-label="Website"
                            >
                              <Globe className="h-3.5 w-3.5" />
                            </a>
                          )}
                          {p.publicEmail && (
                            <a
                              href={`mailto:${p.publicEmail}`}
                              className="inline-flex items-center gap-1 text-ink-secondary hover:text-royal"
                              aria-label="Public Email"
                            >
                              <Mail className="h-3.5 w-3.5" />
                            </a>
                          )}
                        </div>
                        <span className="font-mono text-[10px] text-ink-muted">
                          Updated {p.updatedAt}
                        </span>
                      </div>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        ) : (
          <div className="mt-6 flex flex-col items-center rounded-sm border border-dashed border-line-strong bg-surface px-6 py-14 text-center">
            <Users className="h-8 w-8 text-ink-muted" />
            <h3 className="mt-3 font-serif text-xl font-semibold text-ink">
              No matching alumni found
            </h3>
            <p className="mt-1 text-sm text-ink-muted">
              Try another passing year or clear your search filter.
            </p>
          </div>
        )}

        {filtered.length > displayed.length && (
          <div className="mt-6 flex justify-center gap-3">
            <button
              type="button"
              onClick={() => setVisibleLimit((n) => n + 60)}
              className="rounded-sm border border-line-strong bg-surface px-5 py-2.5 text-xs font-medium text-ink transition-colors hover:border-royal hover:text-royal"
            >
              Show More ({filtered.length - displayed.length} remaining)
            </button>
            <button
              type="button"
              onClick={() => setVisibleLimit(filtered.length)}
              className="rounded-sm border border-line bg-surface-muted px-4 py-2.5 text-xs font-medium text-ink-secondary hover:text-ink"
            >
              Show All
            </button>
          </div>
        )}
      </section>

      {/* Self-Service Auth & Rich Profile Editor Section */}
      <section
        id="update-profile"
        ref={portalRef}
        className="scroll-mt-24 rounded-sm border border-line bg-surface p-6 sm:p-8"
      >
        <div className="flex flex-col justify-between gap-4 border-b border-line pb-5 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-royal">
              <ShieldCheck className="h-3.5 w-3.5" />
              Verified Alumni Portal
            </p>
            <h2 className="mt-1.5 font-serif text-2xl font-semibold text-ink sm:text-3xl">
              {account
                ? `Welcome, ${account.alumniName}`
                : "Claim & Update Your Profile"}
            </h2>
            <p className="mt-2 text-sm text-ink-secondary">
              {account
                ? `Class of ${account.passingYear} · Signed in with ${
                    account.email ?? account.phone
                  }`
                : "Create an account using your email or mobile number. Once approved by Admin, you can upload your photo and publish your full career, education, and venture details."}
            </p>
          </div>

          <div className="flex items-center gap-2">
            {account && (
              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex items-center gap-1.5 rounded-sm border border-line-strong bg-paper px-3.5 py-2 text-xs font-medium text-ink hover:border-rose-300 hover:text-rose-700"
              >
                <LogOut className="h-3.5 w-3.5" />
                Sign Out
              </button>
            )}
            <Link
              href="/admin/alumni"
              className="inline-flex items-center gap-1.5 rounded-sm border border-line bg-surface-muted px-3.5 py-2 text-xs font-medium text-ink-secondary hover:border-royal hover:text-royal"
            >
              <ShieldCheck className="h-3.5 w-3.5" />
              Admin Panel
            </Link>
          </div>
        </div>

        {authLoading ? (
          <div className="flex items-center gap-2 py-12 text-sm text-ink-muted">
            <Loader2 className="h-4 w-4 animate-spin" />
            Checking session...
          </div>
        ) : !account ? (
          /* Sign In / Request Account */
          <div className="mt-6">
            <div className="inline-flex rounded-sm border border-line bg-paper p-1">
              <button
                type="button"
                onClick={() => {
                  setAuthTab("login");
                  setAuthFeedback(null);
                }}
                className={`rounded-sm px-4 py-2 text-xs font-medium transition-colors ${
                  authTab === "login"
                    ? "bg-royal text-white"
                    : "text-ink-secondary hover:text-ink"
                }`}
              >
                Sign In (Approved Alumni)
              </button>
              <button
                type="button"
                onClick={() => {
                  setAuthTab("register");
                  setAuthFeedback(null);
                }}
                className={`rounded-sm px-4 py-2 text-xs font-medium transition-colors ${
                  authTab === "register"
                    ? "bg-royal text-white"
                    : "text-ink-secondary hover:text-ink"
                }`}
              >
                Request Account / Claim Profile
              </button>
            </div>

            {authTab === "login" ? (
              <form onSubmit={handleLogin} className="mt-6 max-w-xl space-y-4">
                <div>
                  <label
                    htmlFor="login-id"
                    className="block text-xs font-semibold uppercase tracking-wider text-ink-secondary"
                  >
                    Approved Email or Mobile Number
                  </label>
                  <input
                    id="login-id"
                    type="text"
                    required
                    value={loginIdentifier}
                    onChange={(e) => setLoginIdentifier(e.target.value)}
                    placeholder="e.g., name@example.com or 9876543210"
                    className="mt-1.5 w-full rounded-sm border border-line-strong bg-paper px-3.5 py-2.5 text-sm text-ink focus:border-royal focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="login-pass"
                    className="block text-xs font-semibold uppercase tracking-wider text-ink-secondary"
                  >
                    Password
                  </label>
                  <input
                    id="login-pass"
                    type="password"
                    required
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    placeholder="Enter your password"
                    className="mt-1.5 w-full rounded-sm border border-line-strong bg-paper px-3.5 py-2.5 text-sm text-ink focus:border-royal focus:outline-none"
                  />
                </div>

                {authFeedback && (
                  <p
                    className={`rounded-sm border p-3 text-xs ${
                      authFeedback.type === "error"
                        ? "border-rose-200 bg-rose-50 text-rose-800"
                        : "border-emerald-200 bg-emerald-50 text-emerald-800"
                    }`}
                  >
                    {authFeedback.text}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={authBusy}
                  className="inline-flex items-center gap-2 rounded-sm bg-royal px-5 py-2.5 text-sm font-medium text-white hover:bg-royal-hover disabled:opacity-60"
                >
                  {authBusy && <Loader2 className="h-4 w-4 animate-spin" />}
                  Sign In to Edit Profile
                </button>
              </form>
            ) : (
              <form onSubmit={handleRegister} className="mt-6 space-y-5">
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setIsNewAlumnus(false)}
                    className={`rounded-sm border px-3 py-1.5 text-xs font-medium ${
                      !isNewAlumnus
                        ? "border-royal bg-royal-soft text-royal"
                        : "border-line bg-paper text-ink-secondary"
                    }`}
                  >
                    I&apos;m listed in the directory
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsNewAlumnus(true)}
                    className={`inline-flex items-center gap-1 rounded-sm border px-3 py-1.5 text-xs font-medium ${
                      isNewAlumnus
                        ? "border-royal bg-royal-soft text-royal"
                        : "border-line bg-paper text-ink-secondary"
                    }`}
                  >
                    <UserPlus className="h-3.5 w-3.5" />
                    Not listed? Register as new
                  </button>
                </div>

                {!isNewAlumnus ? (
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-12">
                    <div className="sm:col-span-4">
                      <label
                        htmlFor="reg-year"
                        className="block text-xs font-semibold uppercase tracking-wider text-ink-secondary"
                      >
                        Passing Year
                      </label>
                      <select
                        id="reg-year"
                        value={pickerYear}
                        onChange={(e) => {
                          setPickerYear(e.target.value);
                          setSelectedId("");
                        }}
                        className="mt-1.5 w-full rounded-sm border border-line-strong bg-paper px-3.5 py-2.5 text-sm text-ink focus:border-royal focus:outline-none"
                      >
                        {yearOptions.map((yr) => (
                          <option key={yr} value={yr}>
                            {yr === "Unlisted" ? "Unlisted Batch" : `Class of ${yr}`}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="sm:col-span-8">
                      <label
                        htmlFor="reg-name-select"
                        className="block text-xs font-semibold uppercase tracking-wider text-ink-secondary"
                      >
                        Select Your Name
                      </label>
                      <select
                        id="reg-name-select"
                        value={selectedId}
                        onChange={(e) => setSelectedId(e.target.value)}
                        className="mt-1.5 w-full rounded-sm border border-line-strong bg-paper px-3.5 py-2.5 text-sm text-ink focus:border-royal focus:outline-none"
                      >
                        <option value="">
                          Choose your name ({pickerCandidates.length} listed)
                        </option>
                        {pickerCandidates.map((c) => (
                          <option key={c.id} value={c.id}>
                            {c.displayLabel}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-12">
                    <div className="sm:col-span-8">
                      <label
                        htmlFor="reg-new-name"
                        className="block text-xs font-semibold uppercase tracking-wider text-ink-secondary"
                      >
                        Full Name
                      </label>
                      <input
                        id="reg-new-name"
                        type="text"
                        required
                        value={newName}
                        onChange={(e) => setNewName(e.target.value)}
                        placeholder="Your full name"
                        className="mt-1.5 w-full rounded-sm border border-line-strong bg-paper px-3.5 py-2.5 text-sm text-ink focus:border-royal focus:outline-none"
                      />
                    </div>
                    <div className="sm:col-span-4">
                      <label
                        htmlFor="reg-new-year"
                        className="block text-xs font-semibold uppercase tracking-wider text-ink-secondary"
                      >
                        Passing Year
                      </label>
                      <input
                        id="reg-new-year"
                        type="text"
                        required
                        value={newPassingYear}
                        onChange={(e) => setNewPassingYear(e.target.value)}
                        placeholder="e.g., 2026"
                        className="mt-1.5 w-full rounded-sm border border-line-strong bg-paper px-3.5 py-2.5 text-sm text-ink focus:border-royal focus:outline-none"
                      />
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <div>
                    <label
                      htmlFor="reg-email"
                      className="block text-xs font-semibold uppercase tracking-wider text-ink-secondary"
                    >
                      Email Address
                    </label>
                    <input
                      id="reg-email"
                      type="email"
                      value={regEmail}
                      onChange={(e) => setRegEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="mt-1.5 w-full rounded-sm border border-line-strong bg-paper px-3.5 py-2.5 text-sm text-ink focus:border-royal focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="reg-phone"
                      className="block text-xs font-semibold uppercase tracking-wider text-ink-secondary"
                    >
                      Mobile Number
                    </label>
                    <input
                      id="reg-phone"
                      type="tel"
                      value={regPhone}
                      onChange={(e) => setRegPhone(e.target.value)}
                      placeholder="10-digit mobile number"
                      className="mt-1.5 w-full rounded-sm border border-line-strong bg-paper px-3.5 py-2.5 text-sm text-ink focus:border-royal focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="reg-pass"
                      className="block text-xs font-semibold uppercase tracking-wider text-ink-secondary"
                    >
                      Create Password (min 6 chars)
                    </label>
                    <input
                      id="reg-pass"
                      type="password"
                      required
                      minLength={6}
                      value={regPassword}
                      onChange={(e) => setRegPassword(e.target.value)}
                      placeholder="Create a password"
                      className="mt-1.5 w-full rounded-sm border border-line-strong bg-paper px-3.5 py-2.5 text-sm text-ink focus:border-royal focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="reg-note"
                    className="block text-xs font-semibold uppercase tracking-wider text-ink-secondary"
                  >
                    Verification Note for Admin (Optional)
                  </label>
                  <input
                    id="reg-note"
                    type="text"
                    value={regNote}
                    onChange={(e) => setRegNote(e.target.value)}
                    placeholder="e.g., Roll number, father's name, or batch detail to help Admin verify quickly"
                    className="mt-1.5 w-full rounded-sm border border-line-strong bg-paper px-3.5 py-2.5 text-sm text-ink focus:border-royal focus:outline-none"
                  />
                </div>

                {authFeedback && (
                  <p
                    className={`rounded-sm border p-3 text-xs ${
                      authFeedback.type === "error"
                        ? "border-rose-200 bg-rose-50 text-rose-800"
                        : "border-emerald-200 bg-emerald-50 text-emerald-800"
                    }`}
                  >
                    {authFeedback.text}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={authBusy}
                  className="inline-flex items-center gap-2 rounded-sm bg-royal px-5 py-2.5 text-sm font-medium text-white hover:bg-royal-hover disabled:opacity-60"
                >
                  {authBusy && <Loader2 className="h-4 w-4 animate-spin" />}
                  Submit Account Request
                </button>
              </form>
            )}
          </div>
        ) : account.status === "pending" ? (
          /* Pending Approval State */
          <div className="mt-6 flex items-start gap-3.5 rounded-sm border border-amber-200 bg-amber-50 p-5 text-amber-900">
            <Clock className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" />
            <div>
              <h3 className="font-serif text-lg font-semibold">
                Pending Admin Approval
              </h3>
              <p className="mt-1 text-sm text-amber-800">
                Your account request for <strong>{account.alumniName}</strong> (
                {account.email ?? account.phone}) is currently awaiting approval from the department admin. Once approved, refresh this page to upload your photo and edit your full profile.
              </p>
            </div>
          </div>
        ) : account.status === "rejected" ? (
          /* Rejected State */
          <div className="mt-6 flex items-start gap-3.5 rounded-sm border border-rose-200 bg-rose-50 p-5 text-rose-900">
            <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-700" />
            <div>
              <h3 className="font-serif text-lg font-semibold">
                Account Request Not Approved
              </h3>
              <p className="mt-1 text-sm text-rose-800">
                Your verification request was declined. Please contact the RGSC BHU B.Voc HTM office to verify your alumni details.
              </p>
            </div>
          </div>
        ) : (
          /* Approved: Full Rich Profile Editor + Photo Upload */
          <form onSubmit={handleSaveProfile} className="mt-6 space-y-8" noValidate>
            {/* Photo Upload Row */}
            <div className="flex flex-col items-start gap-5 rounded-sm border border-line bg-paper p-5 sm:flex-row sm:items-center">
              {photoUrl ? (
                <img
                  src={photoUrl}
                  alt={account.alumniName}
                  className="h-24 w-24 shrink-0 rounded-sm border border-line-strong object-cover"
                />
              ) : (
                <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-sm border border-royal/25 bg-royal-soft font-serif text-2xl font-semibold text-royal">
                  {getInitials(account.alumniName)}
                </div>
              )}

              <div className="space-y-2">
                <p className="text-sm font-semibold text-ink">Profile Photograph</p>
                <p className="text-xs text-ink-muted">
                  Upload a clear portrait (JPG, PNG, or WebP · max 2 MB).
                </p>
                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-sm bg-royal px-3.5 py-2 text-xs font-medium text-white hover:bg-royal-hover">
                    {photoUploading ? (
                      <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    ) : (
                      <Camera className="h-3.5 w-3.5" />
                    )}
                    <span>{photoUrl ? "Replace Photo" : "Upload Photo"}</span>
                    <input
                      type="file"
                      accept="image/jpeg,image/png,image/webp"
                      onChange={handlePhotoUpload}
                      disabled={photoUploading}
                      className="sr-only"
                    />
                  </label>
                  {photoUrl && (
                    <button
                      type="button"
                      onClick={handleRemovePhoto}
                      disabled={photoUploading}
                      className="inline-flex items-center gap-1.5 rounded-sm border border-line-strong bg-surface px-3 py-2 text-xs font-medium text-ink-secondary hover:text-rose-700"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      Remove
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* Career & Status */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              <div className="sm:col-span-2 lg:col-span-3">
                <label className="block text-xs font-semibold uppercase tracking-wider text-ink-secondary">
                  Profile Headline / Tagline
                </label>
                <input
                  type="text"
                  value={headline}
                  onChange={(e) => setHeadline(e.target.value)}
                  placeholder="e.g., Front Office Lead at Taj Hotels | B.Voc HTM '22"
                  className="mt-1.5 w-full rounded-sm border border-line-strong bg-paper px-3.5 py-2.5 text-sm text-ink focus:border-royal focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-ink-secondary">
                  Current Status
                </label>
                <select
                  value={currentStatus}
                  onChange={(e) => setCurrentStatus(e.target.value as AlumniStatus | "")}
                  className="mt-1.5 w-full rounded-sm border border-line-strong bg-paper px-3 py-2.5 text-sm text-ink focus:border-royal focus:outline-none"
                >
                  <option value="">Select status</option>
                  {ALUMNI_STATUSES.map((st) => (
                    <option key={st} value={st}>
                      {st}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-ink-secondary">
                  Industry / Sector
                </label>
                <select
                  value={sector}
                  onChange={(e) => setSector(e.target.value as AlumniSector | "")}
                  className="mt-1.5 w-full rounded-sm border border-line-strong bg-paper px-3 py-2.5 text-sm text-ink focus:border-royal focus:outline-none"
                >
                  <option value="">Select sector</option>
                  {ALUMNI_SECTORS.map((sec) => (
                    <option key={sec} value={sec}>
                      {sec}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-ink-secondary">
                  Current Role / Designation
                </label>
                <input
                  type="text"
                  value={designation}
                  onChange={(e) => setDesignation(e.target.value)}
                  placeholder="e.g., Guest Relations Executive"
                  className="mt-1.5 w-full rounded-sm border border-line-strong bg-paper px-3.5 py-2.5 text-sm text-ink focus:border-royal focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-ink-secondary">
                  Company / Organization
                </label>
                <input
                  type="text"
                  value={organization}
                  onChange={(e) => setOrganization(e.target.value)}
                  placeholder="e.g., Marriott International, IndiGo"
                  className="mt-1.5 w-full rounded-sm border border-line-strong bg-paper px-3.5 py-2.5 text-sm text-ink focus:border-royal focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-ink-secondary">
                  City
                </label>
                <input
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="e.g., Varanasi, Mumbai"
                  className="mt-1.5 w-full rounded-sm border border-line-strong bg-paper px-3.5 py-2.5 text-sm text-ink focus:border-royal focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-ink-secondary">
                  Country
                </label>
                <input
                  type="text"
                  value={country}
                  onChange={(e) => setCountry(e.target.value)}
                  placeholder="e.g., India, UAE"
                  className="mt-1.5 w-full rounded-sm border border-line-strong bg-paper px-3.5 py-2.5 text-sm text-ink focus:border-royal focus:outline-none"
                />
              </div>

              <div className="sm:col-span-2 lg:col-span-3">
                <label className="block text-xs font-semibold uppercase tracking-wider text-ink-secondary">
                  Previous Experience / Past Companies
                </label>
                <input
                  type="text"
                  value={previousExperience}
                  onChange={(e) => setPreviousExperience(e.target.value)}
                  placeholder="e.g., Interned at Taj Ganges Varanasi (2021), Tour Ops at MakeMyTrip (2022–24)"
                  className="mt-1.5 w-full rounded-sm border border-line-strong bg-paper px-3.5 py-2.5 text-sm text-ink focus:border-royal focus:outline-none"
                />
              </div>
            </div>

            {/* Higher Studies & Entrepreneurship */}
            <div className="grid grid-cols-1 gap-4 border-t border-line pt-6 sm:grid-cols-2 lg:grid-cols-3">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-ink-secondary">
                  Higher Studies (Course / Degree)
                </label>
                <input
                  type="text"
                  value={higherStudiesCourse}
                  onChange={(e) => setHigherStudiesCourse(e.target.value)}
                  placeholder="e.g., MBA Tourism & Travel"
                  className="mt-1.5 w-full rounded-sm border border-line-strong bg-paper px-3.5 py-2.5 text-sm text-ink focus:border-royal focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-ink-secondary">
                  University / Institution
                </label>
                <input
                  type="text"
                  value={university}
                  onChange={(e) => setUniversity(e.target.value)}
                  placeholder="e.g., BHU, IITTM"
                  className="mt-1.5 w-full rounded-sm border border-line-strong bg-paper px-3.5 py-2.5 text-sm text-ink focus:border-royal focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-ink-secondary">
                  Higher Studies Year
                </label>
                <input
                  type="text"
                  value={higherStudiesYear}
                  onChange={(e) => setHigherStudiesYear(e.target.value)}
                  placeholder="e.g., 2024"
                  className="mt-1.5 w-full rounded-sm border border-line-strong bg-paper px-3.5 py-2.5 text-sm text-ink focus:border-royal focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-ink-secondary">
                  Venture / Business Name
                </label>
                <input
                  type="text"
                  value={businessName}
                  onChange={(e) => setBusinessName(e.target.value)}
                  placeholder="If entrepreneur"
                  className="mt-1.5 w-full rounded-sm border border-line-strong bg-paper px-3.5 py-2.5 text-sm text-ink focus:border-royal focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-ink-secondary">
                  Business Website
                </label>
                <input
                  type="text"
                  value={businessWebsite}
                  onChange={(e) => setBusinessWebsite(e.target.value)}
                  placeholder="https://yourventure.com"
                  className="mt-1.5 w-full rounded-sm border border-line-strong bg-paper px-3.5 py-2.5 text-sm text-ink focus:border-royal focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-ink-secondary">
                  Business Summary
                </label>
                <input
                  type="text"
                  value={businessDescription}
                  onChange={(e) => setBusinessDescription(e.target.value)}
                  placeholder="What your venture offers"
                  className="mt-1.5 w-full rounded-sm border border-line-strong bg-paper px-3.5 py-2.5 text-sm text-ink focus:border-royal focus:outline-none"
                />
              </div>
            </div>

            {/* Skills, Languages, Achievements, Socials & Bio */}
            <div className="grid grid-cols-1 gap-4 border-t border-line pt-6 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-ink-secondary">
                  Skills (comma-separated)
                </label>
                <input
                  type="text"
                  value={skillsText}
                  onChange={(e) => setSkillsText(e.target.value)}
                  placeholder="e.g., Opera PMS, Amadeus GDS, Revenue Management, Guest Relations"
                  className="mt-1.5 w-full rounded-sm border border-line-strong bg-paper px-3.5 py-2.5 text-sm text-ink focus:border-royal focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-ink-secondary">
                  Languages Spoken (comma-separated)
                </label>
                <input
                  type="text"
                  value={languagesText}
                  onChange={(e) => setLanguagesText(e.target.value)}
                  placeholder="e.g., English, Hindi, French"
                  className="mt-1.5 w-full rounded-sm border border-line-strong bg-paper px-3.5 py-2.5 text-sm text-ink focus:border-royal focus:outline-none"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold uppercase tracking-wider text-ink-secondary">
                  Achievements / Certifications
                </label>
                <input
                  type="text"
                  value={achievements}
                  onChange={(e) => setAchievements(e.target.value)}
                  placeholder="e.g., IATA Foundation Certified, Employee of the Quarter 2025"
                  className="mt-1.5 w-full rounded-sm border border-line-strong bg-paper px-3.5 py-2.5 text-sm text-ink focus:border-royal focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-ink-secondary">
                  LinkedIn URL
                </label>
                <input
                  type="text"
                  value={linkedinUrl}
                  onChange={(e) => setLinkedinUrl(e.target.value)}
                  placeholder="linkedin.com/in/your-profile"
                  className="mt-1.5 w-full rounded-sm border border-line-strong bg-paper px-3.5 py-2.5 text-sm text-ink focus:border-royal focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-ink-secondary">
                  Instagram URL (Optional)
                </label>
                <input
                  type="text"
                  value={instagramUrl}
                  onChange={(e) => setInstagramUrl(e.target.value)}
                  placeholder="instagram.com/yourhandle"
                  className="mt-1.5 w-full rounded-sm border border-line-strong bg-paper px-3.5 py-2.5 text-sm text-ink focus:border-royal focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-ink-secondary">
                  Portfolio / Website URL (Optional)
                </label>
                <input
                  type="text"
                  value={portfolioUrl}
                  onChange={(e) => setPortfolioUrl(e.target.value)}
                  placeholder="https://yoursite.com"
                  className="mt-1.5 w-full rounded-sm border border-line-strong bg-paper px-3.5 py-2.5 text-sm text-ink focus:border-royal focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-ink-secondary">
                  Public Contact Email (Optional)
                </label>
                <input
                  type="email"
                  value={publicEmail}
                  onChange={(e) => setPublicEmail(e.target.value)}
                  placeholder="Only if you want juniors/recruiters to email you"
                  className="mt-1.5 w-full rounded-sm border border-line-strong bg-paper px-3.5 py-2.5 text-sm text-ink focus:border-royal focus:outline-none"
                />
              </div>

              <div className="flex flex-wrap gap-6 pt-1 sm:col-span-2">
                <label className="inline-flex items-center gap-2 text-sm text-ink-secondary">
                  <input
                    type="checkbox"
                    checked={openToMentoring}
                    onChange={(e) => setOpenToMentoring(e.target.checked)}
                    className="h-4 w-4 rounded border-line-strong text-royal"
                  />
                  Open to mentoring current RGSC B.Voc HTM students
                </label>
                <label className="inline-flex items-center gap-2 text-sm text-ink-secondary">
                  <input
                    type="checkbox"
                    checked={openToHiring}
                    onChange={(e) => setOpenToHiring(e.target.checked)}
                    className="h-4 w-4 rounded border-line-strong text-royal"
                  />
                  Open to sharing internship / job referrals
                </label>
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold uppercase tracking-wider text-ink-secondary">
                  About &amp; Advice for Juniors
                </label>
                <textarea
                  rows={3}
                  maxLength={500}
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  placeholder="Share your journey since RGSC BHU or tips for upcoming batches..."
                  className="mt-1.5 w-full rounded-sm border border-line-strong bg-paper px-3.5 py-2.5 text-sm text-ink focus:border-royal focus:outline-none"
                />
              </div>
            </div>

            {profileMessage && (
              <div
                className={`flex flex-wrap items-center justify-between gap-3 rounded-sm border p-4 text-xs ${
                  profileMessage.type === "error"
                    ? "border-rose-200 bg-rose-50 text-rose-900"
                    : "border-emerald-200 bg-emerald-50 text-emerald-900"
                }`}
              >
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0" />
                  <span>{profileMessage.text}</span>
                </div>
                {profileMessage.type === "success" && (
                  <button
                    type="button"
                    onClick={() => {
                      setYearFilter(account.passingYear);
                      setQuery(account.alumniName);
                      setOnlyUpdated(false);
                      document
                        .getElementById("directory")
                        ?.scrollIntoView({ behavior: "smooth" });
                    }}
                    className="inline-flex items-center gap-1 rounded-sm border border-current px-2.5 py-1 font-medium"
                  >
                    <ArrowUp className="h-3 w-3" />
                    View My Card
                  </button>
                )}
              </div>
            )}

            <div className="flex justify-end border-t border-line pt-5">
              <button
                type="submit"
                disabled={savingProfile}
                className="inline-flex items-center gap-2 rounded-sm bg-royal px-6 py-2.5 text-sm font-medium text-white hover:bg-royal-hover disabled:opacity-60"
              >
                {savingProfile ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <CheckCircle2 className="h-4 w-4" />
                )}
                Save &amp; Publish Profile
              </button>
            </div>
          </form>
        )}
      </section>
    </div>
  );
}
