import type { Metadata } from "next";
import { SupplementsPageClient } from "@/components/supplements/SupplementsPageClient";

export const metadata: Metadata = {
  title: "Supplements & Wellness Ecommerce CRO & UX Design",
  description:
    "Science-backed CRO, lab proof sections, and subscription cart optimization for health & nutrition D2C brands. See Supreem Superfoods (+25% revenue) & Bitamin Naturals (+25% AOV).",
  alternates: {
    canonical: "/pages/supplements",
  },
};

export default function SupplementsLandingPage() {
  return <SupplementsPageClient />;
}
