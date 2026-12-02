import Header from "@/components/Header";
import Hero from "@/components/Hero";
import FeaturedCategories, { HomeTextiles } from "@/components/FeaturedCategories";
import Catalog from "@/components/Catalog";
import AboutSection from "@/components/AboutSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main id="principal">
        <Hero />
        <FeaturedCategories />
        <Catalog />
        <HomeTextiles />
        <AboutSection />
      </main>
      <Footer />
    </>
  );
}
