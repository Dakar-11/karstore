import type { Metadata } from "next";
import AboutSection from "@/components/AboutSection";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = { title: "Mundo KAR | Alpaca peruana" };

export default function MundoKarPage() {
  return (
    <>
      <Header />
      <main id="principal" className="mundo-kar-page">
        <AboutSection />
      </main>
      <Footer />
    </>
  );
}
