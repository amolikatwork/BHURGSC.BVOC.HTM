import { NextResponse } from "next/server";
import { ALUMNI_COOKIE_NAME } from "@/lib/alumniAuth";

export async function POST() {
  const res = NextResponse.json({ ok: true });
  res.cookies.set(ALUMNI_COOKIE_NAME, "", {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 0,
  });
  return res;
}
