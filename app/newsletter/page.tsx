import type { Metadata } from "next";
import { NewsletterClient } from "@/components/NewsletterClient";
import { PageHeader } from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "Newsletter & Notices",
  description:
    "Read archived editions of The Vindhya Dispatch newsletter and check latest exams, field visits, and submission notices for B.Voc HTM at RGSC, BHU.",
};

export default function NewsletterPage() {
  return (
    <>
      <PageHeader
        eyebrow="Publications & Circulars"
        title="Newsletter & Notices"
        description="Archive of student and departmental newsletters with an inline web reader, PDF downloads, and the complete notice board linked from the portal ticker."
        breadcrumb="Newsletter & Notices"
      />
      <NewsletterClient />
    </>
  );
}
