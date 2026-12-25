import type { Metadata } from "next";
import { AdminAlumniClient } from "@/components/AdminAlumniClient";
import { PageHeader } from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "Alumni Admin Panel",
  description:
    "Approve or decline alumni email and mobile verification requests for B.Voc HTM at RGSC, BHU.",
};

export default function AdminAlumniPage() {
  return (
    <>
      <PageHeader
        eyebrow="Administration"
        title="Alumni Approval Panel"
        description="Review alumni account requests, approve verified emails or mobile numbers, and pre-approve batch contacts."
        breadcrumb="Admin · Alumni"
      />
      <AdminAlumniClient />
    </>
  );
}
