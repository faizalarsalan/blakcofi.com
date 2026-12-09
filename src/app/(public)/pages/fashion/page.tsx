import type { Metadata } from "next";
import { FashionPageClient } from "@/components/fashion/FashionPageClient";

export const metadata: Metadata = {
  title: "Fashion & Apparel Ecommerce CRO & UX Design | Blakcofi",
  description:
    "We audit D2C fashion and ethnic wear stores and redesign the pages that hurt conversion. See how 2 CRO audits scaled Ethnic Story to 5x ROAS in 3 months.",
  alternates: {
    canonical: "/pages/fashion",
  },
};

export default function FashionLandingPage() {
  return <FashionPageClient />;
}
