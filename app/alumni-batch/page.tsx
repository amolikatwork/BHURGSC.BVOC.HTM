import type { Metadata } from "next";
import fs from "node:fs/promises";
import path from "node:path";
import { Edit3 } from "lucide-react";
import { AlumniBatchClient } from "@/components/AlumniBatchClient";
import { PageHeader } from "@/components/PageHeader";
import {
  BASE_ALUMNI,
  type AlumniProfileUpdate,
  type AlumniRecord,
} from "@/data/alumni";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Alumni & Batch",
  description:
    "Official directory of B.Voc HTM alumni at RGSC, BHU (2018–2025 passing years) with self-service profile updates.",
};

async function getInitialAlumni(): Promise<AlumniRecord[]> {
  try {
    const raw = await fs.readFile(
      path.join(process.cwd(), "data", "alumniProfiles.json"),
      "utf8"
    );
    const parsed = JSON.parse(raw) as {
      overrides?: Record<string, AlumniProfileUpdate>;
      additions?: AlumniRecord[];
    };
    const overrides = parsed.overrides ?? {};
    const additions = Array.isArray(parsed.additions) ? parsed.additions : [];
    return [
      ...BASE_ALUMNI.map((item) => ({
        ...item,
        profile: overrides[item.id],
      })),
      ...additions.map((item) => ({
        ...item,
        profile: overrides[item.id] ?? item.profile,
        isAddedByUser: true,
      })),
    ];
  } catch {
    return BASE_ALUMNI.map((item) => ({ ...item }));
  }
}

export default async function AlumniBatchPage() {
  const initialAlumni = await getInitialAlumni();

  return (
    <>
      <PageHeader
        eyebrow="Graduate Network"
        title="Alumni & Batch Directory"
        description="Browse B.Voc Hospitality & Tourism Management graduates across passing years 2018–2025. Alumni can update their career, higher studies, or venture details directly below."
        breadcrumb="Alumni & Batch"
        action={
          <a
            href="#update-profile"
            className="inline-flex items-center gap-2 rounded-sm bg-royal px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-royal-hover"
          >
            <Edit3 className="h-4 w-4" />
            Update Your Profile
          </a>
        }
      />
      <AlumniBatchClient initialAlumni={initialAlumni} />
    </>
  );
}
