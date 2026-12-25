import crypto from "node:crypto";
import { NextResponse } from "next/server";
import { BASE_ALUMNI } from "@/data/alumni";
import {
  ALUMNI_COOKIE_NAME,
  batchFromPassingYear,
  cleanText,
  hashPassword,
  normalizeEmail,
  normalizePhone,
  readProfilesStore,
  readUsersStore,
  safeAccountView,
  signToken,
  writeProfilesStore,
  writeUsersStore,
  type AlumniAccount,
} from "@/lib/alumniAuth";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = (await req.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
  }

  const email = normalizeEmail(body.email);
  const phone = normalizePhone(body.phone);
  const password = typeof body.password === "string" ? body.password : "";
  const verificationNote = cleanText(body.verificationNote, 240);
  const isNew = body.isNew === true;

  if (!email && !phone) {
    return NextResponse.json(
      { error: "Please provide a valid email address or 10-digit mobile number." },
      { status: 400 }
    );
  }
  if (password.length < 6) {
    return NextResponse.json(
      { error: "Password must be at least 6 characters long." },
      { status: 400 }
    );
  }

  const usersStore = await readUsersStore();
  const profilesStore = await readProfilesStore();

  // Ensure email/phone not already registered
  const duplicate = usersStore.accounts.find(
    (a) =>
      (email && a.email && a.email === email) ||
      (phone && a.phone && a.phone === phone)
  );
  if (duplicate) {
    return NextResponse.json(
      {
        error:
          "An account already exists with this email or mobile number. Please sign in instead.",
      },
      { status: 409 }
    );
  }

  let alumniId: string;
  let alumniName: string;
  let passingYear: string;
  let batch: string;

  if (isNew) {
    const rawName = cleanText(body.name, 100);
    const rawYear = cleanText(body.passingYear, 12);
    if (!rawName || !rawYear) {
      return NextResponse.json(
        { error: "Full name and passing year are required." },
        { status: 400 }
      );
    }
    alumniId = `al-custom-${crypto.randomUUID().slice(0, 8)}`;
    alumniName = rawName;
    passingYear = rawYear;
    batch = batchFromPassingYear(rawYear);
  } else {
    const requestedId = cleanText(body.alumniId, 60);
    if (!requestedId) {
      return NextResponse.json(
        { error: "Please select your name from the alumni directory." },
        { status: 400 }
      );
    }
    const baseMatch = BASE_ALUMNI.find((a) => a.id === requestedId);
    const customMatch = profilesStore.additions.find((a) => a.id === requestedId);
    const target = baseMatch ?? customMatch;
    if (!target) {
      return NextResponse.json(
        { error: "Selected alumnus profile was not found." },
        { status: 404 }
      );
    }
    const alreadyApprovedForProfile = usersStore.accounts.find(
      (a) => a.alumniId === target.id && a.status === "approved"
    );
    if (alreadyApprovedForProfile) {
      return NextResponse.json(
        {
          error:
            "This profile already has an approved account linked to it. Please sign in with your approved email/number, or contact the admin if this is an error.",
        },
        { status: 409 }
      );
    }
    alumniId = target.id;
    alumniName = target.name;
    passingYear = target.passingYear;
    batch = target.batch;
  }

  // Check if admin pre-approved this exact email or phone for this alumnus
  const preApprovedMatch = usersStore.preApproved.find(
    (entry) =>
      entry.alumniId === alumniId &&
      ((email && entry.email && entry.email === email) ||
        (phone && entry.phone && entry.phone === phone))
  );

  const now = new Date().toISOString();
  const account: AlumniAccount = {
    id: `usr-${crypto.randomUUID()}`,
    alumniId,
    alumniName,
    passingYear,
    batch,
    email,
    phone,
    passwordHash: hashPassword(password),
    verificationNote,
    status: preApprovedMatch ? "approved" : "pending",
    requestedAt: now,
    reviewedAt: preApprovedMatch ? now : undefined,
    reviewedBy: preApprovedMatch ? "Admin (Pre-approved)" : undefined,
    isNewAlumnus: isNew,
  };

  usersStore.accounts.push(account);
  await writeUsersStore(usersStore);

  // If pre-approved and new alumnus, add them to public directory immediately
  if (preApprovedMatch && isNew) {
    profilesStore.additions.push({
      id: alumniId,
      name: alumniName,
      passingYear,
      batch,
      isAddedByUser: true,
    });
    await writeProfilesStore(profilesStore);
  }

  const token = await signToken({ role: "alumni", uid: account.id });
  const res = NextResponse.json({
    account: safeAccountView(account),
    message:
      account.status === "approved"
        ? "Your email/number was pre-approved by Admin. You can now edit your profile and upload a photo!"
        : "Account request submitted. Once Admin approves your email or mobile number, you will be able to edit your profile and upload a photo.",
  });
  res.cookies.set(ALUMNI_COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });
  return res;
}
