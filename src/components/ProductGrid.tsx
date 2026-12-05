"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ArrowDownRight, ChevronDown, Columns3, Columns4, SlidersHorizontal } from "lucide-react";
import { type Product, useCart } from "@/context/CartContext";
import { collections, collectionSlugs, matchesCollection, type CollectionSlug } from "@/lib/collections";
import ProductCard from "./ProductCard";
import ProductDetails from "./ProductDetails";
import ProductShowcase from "./ProductShowcase";

interface ProductGridProps {
  products: Product[];
  browse: boolean;
  collectionSlug?: CollectionSlug;
  emptyText?: string;
}

export default function ProductGrid({
  products,
  browse,
  collectionSlug,
  emptyText = "Aún no hay piezas en esta colección.",
}: ProductGridProps) {
  const [expanded, setExpanded] = useState(false);
  const catalogHeading = useRef<HTMLHeadingElement>(null);
  const [audience, setAudience] = useState<CollectionSlug | "">("");
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [limit, setLimit] = useState(4);
  const [category, setCategory] = useState("");
  const [sort, setSort] = useState("featured");
  const [columns, setColumns] = useState(4);
  const [selected, setSelected] = useState<Product | null>(null);
  const detail = useRef<HTMLDialogElement>(null);
  const { addToCart } = useCart();
  const selection = audience ? products.filter((product) => matchesCollection(product, audience)) : products;
  const categories = Array.from(
    new Map(selection.map((p) => [p.category.toLowerCase(), p.category])).entries(),
  );
  const shown = selection.filter((p) => !category || category === p.category.toLowerCase());
  if (sort === "low") shown.sort((a, b) => a.price - b.price);
  if (sort === "high") shown.sort((a, b) => b.price - a.price);
  if (sort === "name") shown.sort((a, b) => a.name.localeCompare(b.name, "es"));
  if (browse && sort === "featured") {
    const order = ["ponchos", "sweaters", "bufandas", "alfombras"];
    const rank = (product: Product) => {
      const index = order.indexOf(product.category.toLowerCase());
      return index === -1 ? order.length : index;
    };
    shown.sort((a, b) => rank(a) - rank(b));
  }
  const postcard =
    collectionSlug && !category && products.length > 0 && products.length < 3
      ? collections[collectionSlug]
      : undefined;
  const visible = browse ? shown.slice(0, limit) : shown;
  useEffect(() => {
    if (selected && !detail.current?.open) detail.current?.showModal();
  }, [selected]);

  useEffect(() => {
    if (expanded) catalogHeading.current?.focus();
  }, [expanded]);

  return (
    <>
      {browse && !expanded && products.length > 0 ? (
        <ProductShowcase
          products={shown}
          onInspect={setSelected}
          onExpand={() => {
            setLimit(products.length);
            setExpanded(true);
          }}
        />
      ) : (
        <>
          {browse && <h2 ref={catalogHeading} tabIndex={-1}>Selección KAR</h2>}
          {browse && (
            <div className="selection-tabs" role="group" aria-label="Elegir colección">
              {(["", ...collectionSlugs] as const).map((slug) => (
                <button
                  key={slug}
                  aria-pressed={audience === slug}
                  onClick={() => {
                    setAudience(slug);
                    setCategory("");
                    setLimit(4);
                  }}
                >
                  {slug ? collections[slug].name : "Todo"}
                </button>
              ))}
            </div>
          )}
          <div className="catalog-tools">
            <div className="sort-row">
              <button
                className="filter-toggle"
                aria-expanded={filtersOpen}
                aria-controls="type-options"
                onClick={() => setFiltersOpen(!filtersOpen)}
              >
                <SlidersHorizontal size={15} /> Filtrar{category ? " (1)" : ""}
              </button>
              <span className="result-count" aria-live="polite">
                {shown.length} {shown.length === 1 ? "pieza" : "piezas"}
              </span>
              {!postcard && (
                <div className="grid-switch" role="group" aria-label="Columnas del catálogo">
                  <button onClick={() => setColumns(3)} aria-pressed={columns === 3} aria-label="Tres columnas">
                    <Columns3 size={17} />
                  </button>
                  <button onClick={() => setColumns(4)} aria-pressed={columns === 4} aria-label="Cuatro columnas">
                    <Columns4 size={17} />
                  </button>
                </div>
              )}
              <label className="sort-select">
                <select aria-label="Ordenar productos" value={sort} onChange={(e) => setSort(e.target.value)}>
                  <option value="featured">Destacados</option>
                  <option value="low">Menor precio</option>
                  <option value="high">Mayor precio</option>
                  <option value="name">Nombre A–Z</option>
                </select>
                <ChevronDown size={14} aria-hidden="true" />
              </label>
            </div>
            <div
              id="type-options"
              className="filter-list"
              hidden={!filtersOpen}
              role="group"
              aria-label="Filtrar por tipo de pieza"
            >
              {[["", "Todo"], ...categories].map(([key, name]) => (
                <button
                  key={key}
                  aria-pressed={category === key}
                  onClick={() => {
                    setCategory(key);
                    setLimit(4);
                  }}
                >
                  {name}
                </button>
              ))}
            </div>
          </div>
          {shown.length ? (
            <div className={`pieces-grid cols-${columns}${postcard ? " compact-" + products.length : ""}`}>
              {visible.map((product) => (
                <ProductCard key={product.id} product={product} onInspect={() => setSelected(product)} />
              ))}
              {postcard && (
                <a className={"collection-postcard postcard-" + collectionSlug} href="#sobre-el-tejido">
                  <Image
                    src={collectionSlug === "pieles-curtidas" ? "/images/campana/casa.webp" : postcard.image}
                    alt={
                      collectionSlug === "pieles-curtidas" ? "Piel de alpaca marfil sobre un banco" : postcard.alt
                    }
                    fill
                    sizes="(max-width:700px) 100vw, 42vw"
                  />
                  <span>
                    {postcard.material} <ArrowDownRight size={19} />
                  </span>
                </a>
              )}
            </div>
          ) : (
            <p className="empty-results">{emptyText}</p>
          )}
          {browse && visible.length < shown.length && (
            <button className="more-pieces" onClick={() => setLimit(limit + 8)}>
              Ver más piezas <span>({shown.length - visible.length})</span>
            </button>
          )}
        </>
      )}
      <dialog
        ref={detail}
        onClose={() => setSelected(null)}
        className="piece-dialog"
        aria-label={selected?.name ?? "Detalle de la pieza"}
        onClick={(e) => {
          if (e.target === e.currentTarget) detail.current?.close();
        }}
      >
        {selected && (
          <ProductDetails
            key={selected.id}
            product={selected}
            onClose={() => detail.current?.close()}
            onAdd={() => {
              detail.current?.close();
              addToCart(selected);
            }}
          />
        )}
      </dialog>
    </>
  );
}
