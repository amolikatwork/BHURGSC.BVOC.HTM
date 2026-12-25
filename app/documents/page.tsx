import type { Metadata } from "next";
import { DocumentsClient } from "@/components/DocumentsClient";
import { PageHeader } from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "Necessary Documents",
  description:
    "Download official B.Voc HTM syllabus PDF, academic calendar, internship NOC formats, bonafide guidelines, field trip consent forms, and exam checklists.",
};

export default function DocumentsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Official Repository"
        title="Necessary Documents"
        description="A scannable, up-to-date repository of syllabi, academic calendars, internship NOC formats, bonafide guidelines, consent forms, and fee/exam checklists."
        breadcrumb="Necessary Documents"
      />
      <DocumentsClient />
    </>
  );
}
