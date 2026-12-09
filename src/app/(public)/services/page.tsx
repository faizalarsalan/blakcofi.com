import type { Metadata } from "next";
import { ServicesClient } from "@/components/services/ServicesClient";

export const metadata: Metadata = {
  title: "CRO & Design Packages",
  description:
    "Fixed-scope D2C conversion audits, landing page sprints, and Shopify/Next.js development for India and global brands.",
  alternates: {
    canonical: "/services",
  },
};

export default function ServicesPage() {
  return <ServicesClient />;
}
