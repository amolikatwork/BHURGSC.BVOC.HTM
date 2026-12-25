import { NextResponse } from "next/server";
import {
  getAlumniSession,
  readProfilesStore,
  safeAccountView,
} from "@/lib/alumniAuth";

export const dynamic = "force-dynamic";

export async function GET() {
  const account = await getAlumniSession();
  if (!account) {
    return NextResponse.json({ authenticated: false, account: null, profile: null });
  }

  const profilesStore = await readProfilesStore();
  const profile =
    profilesStore.overrides[account.alumniId] ??
    profilesStore.additions.find((a) => a.id === account.alumniId)?.profile ??
    null;

  return NextResponse.json({
    authenticated: true,
    account: safeAccountView(account),
    profile,
  });
}
