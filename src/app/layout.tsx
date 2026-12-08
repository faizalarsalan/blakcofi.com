import type { Metadata } from "next";
import { headers } from "next/headers";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { MarketProvider } from "@/lib/market-context";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { getLiveCreatives } from "@/lib/content-service";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  weight: ["400", "500", "600", "700", "800"],
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  weight: ["500", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://blakcofi.com"),
  title: {
    default: "Blakcofi — Brand-First D2C CRO, UX Audits & Conversion Design",
    template: "%s | Blakcofi",
  },
  description:
    "Conversion-optimized design, UX teardowns, and Shopify/Next.js builds for fast-growing D2C brands in India and worldwide.",
  icons: {
    icon: "/favicon.svg",
  },
  openGraph: {
    title: "Blakcofi — Brand-First D2C CRO & UX Design",
    description:
      "A sharp perspective on your D2C customer journey. Async CRO audits, landing pages, and development for India & Global brands.",
    url: "https://blakcofi.com",
    siteName: "Blakcofi",
    type: "website",
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [creatives, reqHeaders] = await Promise.all([
    getLiveCreatives(),
    headers(),
  ]);
  const host = (reqHeaders.get("host") || "").split(":")[0].toLowerCase();
  const isAdminHost =
    host === "admin.blakcofi.com" || host === "admin.localhost";

  return (
    <html lang="en" className={`${jakarta.variable} ${jetbrains.variable}`}>
      <body className="min-h-screen flex flex-col">
        <MarketProvider>
          <Navbar creatives={creatives} isAdminHost={isAdminHost} />
          <main className="flex-1">{children}</main>
          <Footer isAdminHost={isAdminHost} />
        </MarketProvider>
      </body>
    </html>
  );
}
