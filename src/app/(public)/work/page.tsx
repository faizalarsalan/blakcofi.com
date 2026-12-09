import type { Metadata } from "next";
import { getPublishedCaseStudies } from "@/lib/content-service";
import { WorkGalleryClient } from "@/components/work/WorkGalleryClient";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Case Studies & Work",
  description:
    "Explore Blakcofi D2C conversion teardowns, PDP redesigns, and store transformations across India and global brands.",
  alternates: {
    canonical: "/work",
  },
};

export default async function WorkPage() {
  const caseStudies = await getPublishedCaseStudies();
  return <WorkGalleryClient caseStudies={caseStudies} />;
}
