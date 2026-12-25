import { NextResponse } from "next/server";
import {
  ALUMNI_SECTORS,
  ALUMNI_STATUSES,
  BASE_ALUMNI,
  type AlumniProfileUpdate,
  type AlumniSector,
  type AlumniStatus,
} from "@/data/alumni";
import {
  cleanText,
  cleanUrl,
  getAlumniSession,
  mergeAlumniRecords,
  normalizeEmail,
  readProfilesStore,
  writeProfilesStore,
} from "@/lib/alumniAuth";

export const dynamic = "force-dynamic";

function parseTagList(value: unknown, maxItems = 15): string[] | undefined {
  if (Array.isArray(value)) {
    const cleaned = value
      .map((item) => (typeof item === "string" ? item.trim().slice(0, 40) : ""))
      .filter(Boolean)
      .slice(0, maxItems);
    return cleaned.length > 0 ? cleaned : undefined;
  }
  if (typeof value === "string") {
    const cleaned = value
      .split(",")
      .map((item) => item.trim().slice(0, 40))
      .filter(Boolean)
      .slice(0, maxItems);
    return cleaned.length > 0 ? cleaned : undefined;
  }
  return undefined;
}

export async function GET() {
  const store = await readProfilesStore();
  const alumni = mergeAlumniRecords(store);
  return NextResponse.json({
    alumni,
    updatedCount: alumni.filter((a) => Boolean(a.profile)).length,
  });
}

// Strictly protected: ONLY an authenticated & admin-approved alumnus can update their OWN profile.
export async function POST(req: Request) {
  const account = await getAlumniSession();
  if (!account) {
    return NextResponse.json(
      {
        error:
          "Sign in with your approved email or mobile number to edit your profile.",
      },
      { status: 401 }
    );
  }
  if (account.status !== "approved") {
    return NextResponse.json(
      {
        error:
          account.status === "pending"
            ? "Your account request is still pending Admin approval."
            : "Your account request was declined. Please contact the department office.",
      },
      { status: 403 }
    );
  }

  let body: Record<string, unknown>;
  try {
    body = (await req.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const rawStatus = cleanText(body.currentStatus, 40);
  const currentStatus = ALUMNI_STATUSES.includes(rawStatus as AlumniStatus)
    ? (rawStatus as AlumniStatus)
    : undefined;

  const rawSector = cleanText(body.sector, 40);
  const sector = ALUMNI_SECTORS.includes(rawSector as AlumniSector)
    ? (rawSector as AlumniSector)
    : undefined;

  const linkedinUrl = cleanUrl(body.linkedinUrl);
  const instagramUrl = cleanUrl(body.instagramUrl);
  const portfolioUrl = cleanUrl(body.portfolioUrl);
  const businessWebsite = cleanUrl(body.businessWebsite);
  const publicEmail = normalizeEmail(body.publicEmail);

  if (body.linkedinUrl && typeof body.linkedinUrl === "string" && body.linkedinUrl.trim() && !linkedinUrl) {
    return NextResponse.json({ error: "Invalid LinkedIn URL." }, { status: 400 });
  }
  if (body.instagramUrl && typeof body.instagramUrl === "string" && body.instagramUrl.trim() && !instagramUrl) {
    return NextResponse.json({ error: "Invalid Instagram URL." }, { status: 400 });
  }
  if (body.portfolioUrl && typeof body.portfolioUrl === "string" && body.portfolioUrl.trim() && !portfolioUrl) {
    return NextResponse.json({ error: "Invalid Website / Portfolio URL." }, { status: 400 });
  }
  if (body.businessWebsite && typeof body.businessWebsite === "string" && body.businessWebsite.trim() && !businessWebsite) {
    return NextResponse.json({ error: "Invalid Business Website URL." }, { status: 400 });
  }
  if (body.publicEmail && typeof body.publicEmail === "string" && body.publicEmail.trim() && !publicEmail) {
    return NextResponse.json({ error: "Invalid public contact email." }, { status: 400 });
  }

  const store = await readProfilesStore();
  const prev = store.overrides[account.alumniId];

  const mergedProfile: AlumniProfileUpdate = {
    photoUrl: prev?.photoUrl,
    headline: cleanText(body.headline, 120),
    currentStatus,
    designation: cleanText(body.designation, 100),
    organization: cleanText(body.organization, 120),
    previousExperience: cleanText(body.previousExperience, 320),
    sector,
    location: cleanText(body.location, 80),
    country: cleanText(body.country, 60),
    higherStudiesCourse: cleanText(body.higherStudiesCourse, 120),
    university: cleanText(body.university, 120),
    higherStudiesYear: cleanText(body.higherStudiesYear, 12),
    businessName: cleanText(body.businessName, 120),
    businessWebsite,
    businessDescription: cleanText(body.businessDescription, 320),
    skills: parseTagList(body.skills, 15),
    languages: parseTagList(body.languages, 10),
    achievements: cleanText(body.achievements, 400),
    linkedinUrl,
    instagramUrl,
    portfolioUrl,
    publicEmail,
    openToMentoring: body.openToMentoring === true,
    openToHiring: body.openToHiring === true,
    bio: cleanText(body.bio, 500),
    updatedAt: new Date().toISOString().slice(0, 10),
  };

  store.overrides[account.alumniId] = mergedProfile;

  // Ensure approved new alumnus exists in public additions
  const existsInBase = BASE_ALUMNI.some((a) => a.id === account.alumniId);
  const existsInAdditions = store.additions.some((a) => a.id === account.alumniId);
  if (!existsInBase && !existsInAdditions) {
    store.additions.push({
      id: account.alumniId,
      name: account.alumniName,
      passingYear: account.passingYear,
      batch: account.batch,
      isAddedByUser: true,
    });
  }

  await writeProfilesStore(store);

  const alumni = mergeAlumniRecords(store);
  const updatedRecord = alumni.find((a) => a.id === account.alumniId);

  return NextResponse.json({
    saved: "server",
    record: updatedRecord,
    alumni,
  });
}
