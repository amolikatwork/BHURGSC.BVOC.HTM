import crypto from "node:crypto";
import { NextResponse } from "next/server";
import { BASE_ALUMNI } from "@/data/alumni";
import {
  cleanText,
  isAdminAuthenticated,
  normalizeEmail,
  normalizePhone,
  readProfilesStore,
  readUsersStore,
  safeAccountView,
  writeProfilesStore,
  writeUsersStore,
  type AccountStatus,
} from "@/lib/alumniAuth";

export const dynamic = "force-dynamic";

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Admin authentication required." }, { status: 401 });
  }

  const usersStore = await readUsersStore();
  const profilesStore = await readProfilesStore();

  const accounts = usersStore.accounts
    .slice()
    .sort((a, b) => b.requestedAt.localeCompare(a.requestedAt))
    .map(safeAccountView);

  return NextResponse.json({
    accounts,
    preApproved: usersStore.preApproved.slice().reverse(),
    stats: {
      pending: accounts.filter((a) => a.status === "pending").length,
      approved: accounts.filter((a) => a.status === "approved").length,
      rejected: accounts.filter((a) => a.status === "rejected").length,
      updatedProfiles: Object.keys(profilesStore.overrides).length,
    },
  });
}

// Approve / Reject / Revoke an alumni account request
export async function PATCH(req: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Admin authentication required." }, { status: 401 });
  }

  let body: Record<string, unknown>;
  try {
    body = (await req.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
  }

  const accountId = cleanText(body.accountId, 80);
  const nextStatus = cleanText(body.status, 20) as AccountStatus | undefined;

  if (!accountId || !nextStatus || !["approved", "rejected", "pending"].includes(nextStatus)) {
    return NextResponse.json(
      { error: "Valid accountId and status (approved, rejected, pending) are required." },
      { status: 400 }
    );
  }

  const usersStore = await readUsersStore();
  const account = usersStore.accounts.find((a) => a.id === accountId);
  if (!account) {
    return NextResponse.json({ error: "Account request not found." }, { status: 404 });
  }

  account.status = nextStatus;
  account.reviewedAt = new Date().toISOString();
  account.reviewedBy = "Department Admin";
  await writeUsersStore(usersStore);

  // If approving a brand-new alumnus not yet on the directory, publish them right away
  if (nextStatus === "approved" && account.isNewAlumnus) {
    const profilesStore = await readProfilesStore();
    const existsInBase = BASE_ALUMNI.some((a) => a.id === account.alumniId);
    const existsInAdditions = profilesStore.additions.some(
      (a) => a.id === account.alumniId
    );
    if (!existsInBase && !existsInAdditions) {
      profilesStore.additions.push({
        id: account.alumniId,
        name: account.alumniName,
        passingYear: account.passingYear,
        batch: account.batch,
        isAddedByUser: true,
      });
      await writeProfilesStore(profilesStore);
    }
  }

  return NextResponse.json({ account: safeAccountView(account) });
}

// Pre-approve / whitelist an email or mobile number for a listed alumnus
export async function POST(req: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Admin authentication required." }, { status: 401 });
  }

  let body: Record<string, unknown>;
  try {
    body = (await req.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
  }

  const alumniId = cleanText(body.alumniId, 60);
  const email = normalizeEmail(body.email);
  const phone = normalizePhone(body.phone);

  if (!alumniId || (!email && !phone)) {
    return NextResponse.json(
      { error: "Select an alumnus and enter an email address or 10-digit mobile number." },
      { status: 400 }
    );
  }

  const profilesStore = await readProfilesStore();
  const target =
    BASE_ALUMNI.find((a) => a.id === alumniId) ??
    profilesStore.additions.find((a) => a.id === alumniId);

  if (!target) {
    return NextResponse.json({ error: "Alumnus record not found." }, { status: 404 });
  }

  const usersStore = await readUsersStore();
  const entry = {
    id: `pre-${crypto.randomUUID().slice(0, 8)}`,
    alumniId: target.id,
    alumniName: target.name,
    passingYear: target.passingYear,
    email,
    phone,
    addedAt: new Date().toISOString(),
  };
  usersStore.preApproved.push(entry);

  // Also auto-approve any existing pending request matching that exact email/phone & alumnus
  for (const acc of usersStore.accounts) {
    if (
      acc.alumniId === target.id &&
      acc.status === "pending" &&
      ((email && acc.email === email) || (phone && acc.phone === phone))
    ) {
      acc.status = "approved";
      acc.reviewedAt = new Date().toISOString();
      acc.reviewedBy = "Admin (Pre-approved)";
    }
  }

  await writeUsersStore(usersStore);
  return NextResponse.json({ entry });
}

export async function DELETE(req: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Admin authentication required." }, { status: 401 });
  }

  const { searchParams } = new URL(req.url);
  const id = searchParams.get("preApprovedId");
  if (!id) {
    return NextResponse.json({ error: "Missing preApprovedId." }, { status: 400 });
  }

  const usersStore = await readUsersStore();
  usersStore.preApproved = usersStore.preApproved.filter((p) => p.id !== id);
  await writeUsersStore(usersStore);
  return NextResponse.json({ ok: true });
}
