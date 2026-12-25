import type { Metadata } from "next";
import { AchievementsEventsClient } from "@/components/AchievementsEventsClient";
import { PageHeader } from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "Achievements & Events",
  description:
    "Student and batch achievements alongside academic tours, workshops, campus drives, and VPL3 2026 at RGSC, BHU.",
};

export default function AchievementsEventsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Campus Life & Distinctions"
        title="Achievements & Events"
        description="A unified record of student competitions, fellowships, academic field tours across Lucknow, Sonbhadra, and Varanasi, and flagship campus events including VPL3 2026."
        breadcrumb="Achievements & Events"
      />
      <AchievementsEventsClient />
    </>
  );
}
