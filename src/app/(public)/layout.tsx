import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { getLiveCreatives } from "@/lib/content-service";

export default async function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const creatives = await getLiveCreatives();

  return (
    <>
      <Navbar creatives={creatives} />
      <main className="flex-1">{children}</main>
      <Footer />
    </>
  );
}
