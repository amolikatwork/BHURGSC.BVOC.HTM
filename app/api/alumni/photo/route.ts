import crypto from "node:crypto";
import fs from "node:fs/promises";
import path from "node:path";
import { NextResponse } from "next/server";
import {
  UPLOADS_DIR,
  getAlumniSession,
  readProfilesStore,
  writeProfilesStore,
} from "@/lib/alumniAuth";

export const dynamic = "force-dynamic";

const MAX_BYTES = 2 * 1024 * 1024; // 2 MB

function detectImageType(buf: Buffer): { ext: string; mime: string } | null {
  if (buf.length < 12) return null;
  // JPEG: FF D8 FF
  if (buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) {
    return { ext: "jpg", mime: "image/jpeg" };
  }
  // PNG: 89 50 4E 47 0D 0A 1A 0A
  if (
    buf[0] === 0x89 &&
    buf[1] === 0x50 &&
    buf[2] === 0x4e &&
    buf[3] === 0x47
  ) {
    return { ext: "png", mime: "image/png" };
  }
  // WEBP: RIFF....WEBP
  if (
    buf.toString("ascii", 0, 4) === "RIFF" &&
    buf.toString("ascii", 8, 12) === "WEBP"
  ) {
    return { ext: "webp", mime: "image/webp" };
  }
  return null;
}

async function deleteOldPhotoFile(photoUrl?: string) {
  if (!photoUrl) return;
  const prefix = "/api/alumni/photo/";
  if (!photoUrl.startsWith(prefix)) return;
  const oldName = photoUrl.slice(prefix.length);
  if (!/^[a-zA-Z0-9._-]+$/.test(oldName)) return;
  try {
    await fs.unlink(path.join(UPLOADS_DIR, oldName));
  } catch {
    // ignore if missing
  }
}

export async function POST(req: Request) {
  const account = await getAlumniSession();
  if (!account) {
    return NextResponse.json(
      { error: "Please sign in to upload your profile photo." },
      { status: 401 }
    );
  }
  if (account.status !== "approved") {
    return NextResponse.json(
      { error: "Your account must be approved by Admin before uploading a photo." },
      { status: 403 }
    );
  }

  let formData: FormData;
  try {
    formData = await req.formData();
  } catch {
    return NextResponse.json({ error: "Invalid upload payload." }, { status: 400 });
  }

  const file = formData.get("photo");
  if (!(file instanceof File)) {
    return NextResponse.json({ error: "Please choose an image file." }, { status: 400 });
  }
  if (file.size === 0 || file.size > MAX_BYTES) {
    return NextResponse.json(
      { error: "Photo must be a JPG, PNG, or WebP image under 2 MB." },
      { status: 400 }
    );
  }

  const buffer = Buffer.from(await file.arrayBuffer());
  const detected = detectImageType(buffer);
  if (!detected) {
    return NextResponse.json(
      { error: "Unsupported file format. Only valid JPG, PNG, or WebP images are allowed." },
      { status: 400 }
    );
  }

  await fs.mkdir(UPLOADS_DIR, { recursive: true });
  const safeId = account.alumniId.replace(/[^a-zA-Z0-9_-]/g, "");
  const filename = `${safeId}-${crypto.randomUUID().slice(0, 12)}.${detected.ext}`;
  await fs.writeFile(path.join(UPLOADS_DIR, filename), buffer);

  const profilesStore = await readProfilesStore();
  const prev = profilesStore.overrides[account.alumniId];
  await deleteOldPhotoFile(prev?.photoUrl);

  const photoUrl = `/api/alumni/photo/${filename}`;
  profilesStore.overrides[account.alumniId] = {
    ...prev,
    photoUrl,
    updatedAt: new Date().toISOString().slice(0, 10),
  };
  await writeProfilesStore(profilesStore);

  return NextResponse.json({ photoUrl });
}

export async function DELETE() {
  const account = await getAlumniSession();
  if (!account || account.status !== "approved") {
    return NextResponse.json({ error: "Unauthorized." }, { status: 403 });
  }

  const profilesStore = await readProfilesStore();
  const prev = profilesStore.overrides[account.alumniId];
  if (prev?.photoUrl) {
    await deleteOldPhotoFile(prev.photoUrl);
    profilesStore.overrides[account.alumniId] = {
      ...prev,
      photoUrl: undefined,
      updatedAt: new Date().toISOString().slice(0, 10),
    };
    await writeProfilesStore(profilesStore);
  }
  return NextResponse.json({ ok: true });
}
