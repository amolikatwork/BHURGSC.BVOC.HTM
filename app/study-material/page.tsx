import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { StudyMaterialClient } from "@/components/StudyMaterialClient";

export const metadata: Metadata = {
  title: "Study Material",
  description:
    "Browse Previous Year Questions (PYQs), lecture notes, and reference guides for B.Voc HTM at RGSC, BHU.",
};

export default function StudyMaterialPage() {
  return (
    <>
      <PageHeader
        eyebrow="Academic Repository"
        title="Study Material"
        description="Searchable archive of previous year question papers (PYQs), curated lecture notes, and quick-reference sheets organized by semester, year, and subject code."
        breadcrumb="Study Material"
      />
      <StudyMaterialClient />
    </>
  );
}
