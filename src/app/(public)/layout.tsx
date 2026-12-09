import Script from "next/script";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { getLiveCreatives } from "@/lib/content-service";

export default async function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const creatives = await getLiveCreatives();
  const gaId = process.env.NEXT_PUBLIC_GA_ID?.trim();
  const validGaId = gaId && /^G-[A-Z0-9]+$/i.test(gaId) ? gaId : null;

  return (
    <>
      {validGaId && (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${validGaId}`}
            strategy="afterInteractive"
          />
          <Script id="ga4-init" strategy="afterInteractive">
            {`window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date()); gtag('config', '${validGaId}');`}
          </Script>
        </>
      )}
      <Navbar creatives={creatives} />
      <main className="flex-1">{children}</main>
      <Footer />
    </>
  );
}
