import Header from "@/components/Header";
import Hero from "@/components/Hero";
import FeaturedCategories from "@/components/FeaturedCategories";
import Catalog from "@/components/Catalog";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main id="principal">
        <Hero />
        <Catalog />
        <FeaturedCategories />
      </main>
      <Footer />
    </>
  );
}
