import type { Metadata } from "next";
import Catalog from "@/components/Catalog";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = { title: "Buscar en KAR", robots: { index: false } };

export default function SearchPage({ searchParams }: { searchParams: { q?: string | string[] } }) {
  const query = (Array.isArray(searchParams.q) ? searchParams.q[0] : searchParams.q)?.trim() ?? "";
  return (
    <>
      <Header />
      <main id="principal">
        <header className="wrap collection-title search-title">
          <h1>{query ? "Resultados de búsqueda" : "Todo el catálogo"}</h1>
          {query && <p>«{query}»</p>}
        </header>
        <Catalog query={query} />
      </main>
      <Footer />
    </>
  );
}
