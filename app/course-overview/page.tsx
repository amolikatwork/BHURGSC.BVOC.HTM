import type { Metadata } from "next";
import Link from "next/link";
import { BookOpen } from "lucide-react";
import { CourseOverviewClient } from "@/components/CourseOverviewClient";
import { PageHeader } from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "Course Overview",
  description:
    "Explore the 3-year / 6-semester B.Voc in Hospitality and Tourism Management structure, skill vs. theory split, career paths, and semester subjects at RGSC, BHU.",
};

export default function CourseOverviewPage() {
  return (
    <>
      <PageHeader
        eyebrow="Academic Program"
        title="Course Overview & Curriculum"
        description="A structured 3-year, 6-semester B.Voc degree balancing hospitality operations, airline fare systems, tourism law, finance, and hands-on field exposure."
        breadcrumb="Course Overview"
        action={
          <Link
            href="/study-material"
            className="inline-flex items-center gap-2 rounded-sm border border-line-strong bg-surface px-4 py-2.5 text-sm font-medium text-ink transition-colors hover:border-royal hover:text-royal"
          >
            <BookOpen className="h-4 w-4 text-royal" />
            Browse Study Material
          </Link>
        }
      />
      <CourseOverviewClient />
    </>
  );
}
