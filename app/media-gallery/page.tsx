import type { Metadata } from "next";
import { MediaGalleryClient } from "@/components/MediaGalleryClient";
import { PageHeader } from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "Media Gallery",
  description:
    "Destination photo gallery, YouTube vlogs and talks, and Instagram snapshots from B.Voc HTM at RGSC, BHU.",
};

export default function MediaGalleryPage() {
  return (
    <>
      <PageHeader
        eyebrow="Visual Archive"
        title="Media Gallery"
        description="Field visit photography across Varanasi, Sonbhadra, and Lucknow alongside student documentaries, event recaps, YouTube talks, and Instagram highlights."
        breadcrumb="Media Gallery"
      />
      <MediaGalleryClient />
    </>
  );
}
