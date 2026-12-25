import crypto from "node:crypto";
import fs from "node:fs/promises";
import path from "node:path";
import { cookies } from "next/headers";
import {
  BASE_ALUMNI,
  type AlumniProfileUpdate,
  type AlumniRecord,
} from "@/data/alumni";

export type AccountStatus = "pending" | "approved" | "rejected";

export interface AlumniAccount {
  id: string;
  alumniId: string;
  alumniName: string;
  passingYear: string;
  batch: string;
  email?: string;
  phone?: string;
  passwordHash: string;
  verificationNote?: string;
  status: AccountStatus;
  requestedAt: string;
  reviewedAt?: string;
  reviewedBy?: string;
  isNewAlumnus?: boolean;
}

export interface PreApprovedEntry {
  id: string;
  alumniId: string;
  alumniName: string;
  passingYear: string;
  email?: string;
  phone?: string;
  addedAt: string;
}

export interface UsersStore {
  accounts: AlumniAccount[];
  preApproved: PreApprovedEntry[];
}

export interface ProfilesStore {
  overrides: Record<string, AlumniProfileUpdate>;
  additions: AlumniRecord[];
}

export const ALUMNI_COOKIE_NAME = "rgsc_alumni_session";
export const ADMIN_COOKIE_NAME = "rgsc_admin_session";

const DATA_DIR = path.join(process.cwd(), "data");
const SECRET_PATH = path.join(DATA_DIR, ".session-secret");
export const USERS_PATH = path.join(DATA_DIR, "alumniUsers.json");
export const PROFILES_PATH = path.join(DATA_DIR, "alumniProfiles.json");
export const UPLOADS_DIR = path.join(DATA_DIR, "uploads", "alumni");

const SESSION_TTL_MS = 1000 * 60 * 60 * 24 * 7; // 7 days

// Admin credentials (override via .env.local before production deployment)
export function getAdminCredentials() {
  return {
    username: process.env.ADMIN_USERNAME || "admin",
    password: process.env.ADMIN_PASSWORD || "rgsc-bhu-admin-2026",
  };
}

let cachedSecret: string | null = null;

async function getSessionSecret(): Promise<string> {
  if (process.env.ALUMNI_SESSION_SECRET) {
    return process.env.ALUMNI_SESSION_SECRET;
  }
  if (cachedSecret) return cachedSecret;
  try {
    const existing = (await fs.readFile(SECRET_PATH, "utf8")).trim();
    if (existing.length >= 32) {
      cachedSecret = existing;
      return existing;
    }
  } catch {
    // create below
  }
  const generated = crypto.randomBytes(32).toString("hex");
  try {
    await fs.mkdir(DATA_DIR, { recursive: true });
    await fs.writeFile(SECRET_PATH, generated, { encoding: "utf8", mode: 0o600 });
  } catch {
    // fall back to in-memory secret on read-only hosts
  }
  cachedSecret = generated;
  return generated;
}

export function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString("hex");
  const derived = crypto.scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${derived}`;
}

export function verifyPassword(password: string, storedHash: string): boolean {
  const [salt, keyHex] = storedHash.split(":");
  if (!salt || !keyHex) return false;
  const derived = crypto.scryptSync(password, salt, 64);
  const stored = Buffer.from(keyHex, "hex");
  if (derived.length !== stored.length) return false;
  return crypto.timingSafeEqual(derived, stored);
}

export function normalizeEmail(value: unknown): string | undefined {
  if (typeof value !== "string") return undefined;
  const trimmed = value.trim().toLowerCase();
  if (!trimmed) return undefined;
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) return undefined;
  return trimmed.slice(0, 140);
}

export function normalizePhone(value: unknown): string | undefined {
  if (typeof value !== "string") return undefined;
  const digits = value.replace(/\D/g, "");
  if (digits.length < 10 || digits.length > 15) return undefined;
  // Normalize 12-digit Indian numbers starting with 91 to last 10 digits for reliable matching
  if (digits.length === 12 && digits.startsWith("91")) {
    return digits.slice(2);
  }
  return digits;
}

export function cleanText(value: unknown, maxLen = 120): string | undefined {
  if (typeof value !== "string") return undefined;
  const trimmed = value.trim().slice(0, maxLen);
  return trimmed.length > 0 ? trimmed : undefined;
}

export function cleanUrl(value: unknown): string | undefined {
  if (typeof value !== "string") return undefined;
  const trimmed = value.trim();
  if (!trimmed) return undefined;
  const withProtocol = /^https?:\/\//i.test(trimmed)
    ? trimmed
    : `https://${trimmed}`;
  try {
    const parsed = new URL(withProtocol);
    if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
      return undefined;
    }
    return parsed.toString();
  } catch {
    return undefined;
  }
}

export function batchFromPassingYear(year: string): string {
  if (!/^\d{4}$/.test(year)) return "Unlisted";
  const end = Number.parseInt(year, 10);
  if (end < 2018 || end > 2035) return year;
  return `${end - 3}–${end}`;
}

export async function signToken(payload: Record<string, string | number>): Promise<string> {
  const secret = await getSessionSecret();
  const data = Buffer.from(
    JSON.stringify({ ...payload, exp: Date.now() + SESSION_TTL_MS }),
    "utf8"
  ).toString("base64url");
  const sig = crypto
    .createHmac("sha256", secret)
    .update(data)
    .digest("base64url");
  return `${data}.${sig}`;
}

export async function verifyToken(token: string | undefined): Promise<Record<string, unknown> | null> {
  if (!token) return null;
  const [data, sig] = token.split(".");
  if (!data || !sig) return null;
  const secret = await getSessionSecret();
  const expected = crypto
    .createHmac("sha256", secret)
    .update(data)
    .digest("base64url");
  const a = Buffer.from(sig);
  const b = Buffer.from(expected);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return null;
  try {
    const parsed = JSON.parse(Buffer.from(data, "base64url").toString("utf8")) as Record<string, unknown>;
    if (typeof parsed.exp !== "number" || Date.now() > parsed.exp) return null;
    return parsed;
  } catch {
    return null;
  }
}

export async function readUsersStore(): Promise<UsersStore> {
  try {
    const raw = await fs.readFile(USERS_PATH, "utf8");
    const parsed = JSON.parse(raw) as Partial<UsersStore>;
    return {
      accounts: Array.isArray(parsed.accounts) ? parsed.accounts : [],
      preApproved: Array.isArray(parsed.preApproved) ? parsed.preApproved : [],
    };
  } catch {
    return { accounts: [], preApproved: [] };
  }
}

export async function writeUsersStore(store: UsersStore): Promise<void> {
  await fs.mkdir(DATA_DIR, { recursive: true });
  await fs.writeFile(USERS_PATH, JSON.stringify(store, null, 2), "utf8");
}

export async function readProfilesStore(): Promise<ProfilesStore> {
  try {
    const raw = await fs.readFile(PROFILES_PATH, "utf8");
    const parsed = JSON.parse(raw) as Partial<ProfilesStore>;
    return {
      overrides:
        parsed.overrides && typeof parsed.overrides === "object"
          ? parsed.overrides
          : {},
      additions: Array.isArray(parsed.additions) ? parsed.additions : [],
    };
  } catch {
    return { overrides: {}, additions: [] };
  }
}

export async function writeProfilesStore(store: ProfilesStore): Promise<void> {
  await fs.mkdir(DATA_DIR, { recursive: true });
  await fs.writeFile(PROFILES_PATH, JSON.stringify(store, null, 2), "utf8");
}

export function mergeAlumniRecords(store: ProfilesStore): AlumniRecord[] {
  const baseMerged: AlumniRecord[] = BASE_ALUMNI.map((item) => ({
    ...item,
    profile: store.overrides[item.id],
  }));
  const additionMerged: AlumniRecord[] = store.additions.map((item) => ({
    ...item,
    profile: store.overrides[item.id] ?? item.profile,
    isAddedByUser: true,
  }));
  return [...baseMerged, ...additionMerged];
}

export async function getAlumniSession(): Promise<AlumniAccount | null> {
  const jar = await cookies();
  const token = jar.get(ALUMNI_COOKIE_NAME)?.value;
  const payload = await verifyToken(token);
  if (!payload || payload.role !== "alumni" || typeof payload.uid !== "string") {
    return null;
  }
  const store = await readUsersStore();
  return store.accounts.find((a) => a.id === payload.uid) ?? null;
}

export async function isAdminAuthenticated(): Promise<boolean> {
  const jar = await cookies();
  const token = jar.get(ADMIN_COOKIE_NAME)?.value;
  const payload = await verifyToken(token);
  return Boolean(payload && payload.role === "admin");
}

export function safeAccountView(account: AlumniAccount) {
  return {
    id: account.id,
    alumniId: account.alumniId,
    alumniName: account.alumniName,
    passingYear: account.passingYear,
    batch: account.batch,
    email: account.email,
    phone: account.phone,
    verificationNote: account.verificationNote,
    status: account.status,
    requestedAt: account.requestedAt,
    reviewedAt: account.reviewedAt,
    reviewedBy: account.reviewedBy,
    isNewAlumnus: account.isNewAlumnus,
  };
}
