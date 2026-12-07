import { getPublishedCaseStudies } from "@/lib/content-service";
import { WorkGalleryClient } from "@/components/work/WorkGalleryClient";

export default async function WorkPage() {
  const caseStudies = await getPublishedCaseStudies();
  return <WorkGalleryClient caseStudies={caseStudies} />;
}
