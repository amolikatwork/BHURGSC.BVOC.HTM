import { NextResponse } from "next/server";
import {
  ALUMNI_COOKIE_NAME,
  normalizeEmail,
  normalizePhone,
  readUsersStore,
  safeAccountView,
  signToken,
  verifyPassword,
} from "@/lib/alumniAuth";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = (await req.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
  }

  const identifier = typeof body.identifier === "string" ? body.identifier.trim() : "";
  const password = typeof body.password === "string" ? body.password : "";

  if (!identifier || !password) {
    return NextResponse.json(
      { error: "Please enter your email or mobile number and password." },
      { status: 400 }
    );
  }

  const asEmail = normalizeEmail(identifier);
  const asPhone = normalizePhone(identifier);

  const store = await readUsersStore();
  const account = store.accounts.find(
    (a) =>
      (asEmail && a.email === asEmail) || (asPhone && a.phone === asPhone)
  );

  if (!account || !verifyPassword(password, account.passwordHash)) {
    return NextResponse.json(
      { error: "Invalid email/mobile number or password." },
      { status: 401 }
    );
  }

  const token = await signToken({ role: "alumni", uid: account.id });
  const res = NextResponse.json({
    account: safeAccountView(account),
  });
  res.cookies.set(ALUMNI_COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });
  return res;
}
