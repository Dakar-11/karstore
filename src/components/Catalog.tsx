import { Suspense } from "react";
import { unstable_noStore as noStore } from "next/cache";
import { getStoredProducts } from "@/lib/productsStore";
import { matchesCollection, type CollectionSlug } from "@/lib/collections";
import ProductGrid from "./ProductGrid";

interface CatalogProps {
  slug?: CollectionSlug;
  query?: string;
}

function normalize(text: string) {
  return text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLocaleLowerCase("es");
}

async function CatalogItems({ slug, query }: CatalogProps) {
  noStore();
  const terms = normalize(query ?? "")
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  const products = (await getStoredProducts()).filter((product) => {
    if (slug && !matchesCollection(product, slug)) return false;
    if (!terms.length) return true;
    const fields = normalize(
      [
        product.name,
        product.category,
        product.description,
        product.material,
        product.gender,
        product.branch,
        ...(product.colors ?? []),
        ...(product.tags ?? []),
      ].join(" "),
    );
    return terms.every((term) => fields.includes(term));
  });
  return (
    <ProductGrid
      products={products}
      collectionSlug={slug}
      browse={!slug && query === undefined}
      emptyText={
        query
          ? "No encontramos piezas para esta búsqueda. Prueba con un material o un tipo de prenda."
          : undefined
      }
    />
  );
}

export default function Catalog({ slug, query }: CatalogProps) {
  const home = !slug && query === undefined;
  return (
    <section
      className={"wrap shop-catalog" + (home ? " shop-selection" : "")}
      id="coleccion"
      aria-label={home ? "Selección KAR" : "Catálogo de productos"}
    >
      {home && <h2>Selección KAR</h2>}
      <Suspense
        fallback={
          <div className="catalog-loading" role="status">
            Cargando las piezas…
          </div>
        }
      >
        <CatalogItems key={query ?? slug ?? "home"} slug={slug} query={query} />
      </Suspense>
    </section>
  );
}
