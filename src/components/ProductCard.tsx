"use client";

import Image from "next/image";
import { ArrowUpRight, Heart, Plus } from "lucide-react";
import { useState } from "react";
import { type Product, useCart } from "@/context/CartContext";

export const priceLabel = (price: number) =>
  "S/ " +
  price.toLocaleString("es-PE", {
    minimumFractionDigits: Number.isInteger(price) ? 0 : 2,
    maximumFractionDigits: 2,
  });

export function ProductImage({
  product,
  sizes,
  fullResolution = false,
}: {
  product: Product;
  sizes: string;
  fullResolution?: boolean;
}) {
  const alt =
    product.image === "/images/fibra-marfil.webp" ? product.name + ", detalle del pelo" : product.name;
  return (
    <Image
      src={product.image}
      alt={alt}
      fill
      sizes={sizes}
      loading={fullResolution ? "eager" : "lazy"}
      unoptimized={fullResolution || /^https?:\/\//i.test(product.image)}
    />
  );
}

export default function ProductCard({ product, onInspect }: { product: Product; onInspect: () => void }) {
  const { addToCart } = useCart();
  const [saved, setSaved] = useState(false);
  const reduced = !!product.original_price && product.original_price > product.price;

  return (
    <article className="piece" id={`product-${product.id}`}>
      <div className="piece-photo">
        <button className="photo-button" onClick={onInspect} aria-label={"Ver detalles de " + product.name}>
          <ProductImage product={product} sizes="(max-width: 700px) 48vw, (max-width: 1000px) 32vw, 25vw" />
          <span className="quick-view" aria-hidden="true">
            Vista rápida <ArrowUpRight size={13} />
          </span>
        </button>
        {product.badge && (
          <span className="piece-badge">{product.badge === "NEW" ? "Nuevo" : product.badge}</span>
        )}
        <button
          className="wish-button"
          aria-label={"Marcar como favorito " + product.name}
          aria-pressed={saved}
          onClick={() => setSaved(!saved)}
        >
          <Heart size={16} fill={saved ? "currentColor" : "none"} />
        </button>
      </div>
      <div className="piece-info">
        <div className="piece-copy">
          <p className="piece-category">{product.category}</p>
          <h3>
            <button onClick={onInspect}>{product.name}</button>
          </h3>
          <div className="price">
            {priceLabel(product.price)} {reduced && <del>{priceLabel(product.original_price!)}</del>}
          </div>
          {!!product.colors?.length && (
            <p className="piece-colors">
              {product.colors.length === 1 ? product.colors[0] : product.colors.length + " colores"}
            </p>
          )}
        </div>
        <button
          className="add-piece"
          onClick={() => addToCart(product)}
          aria-label={"Añadir a la bolsa " + product.name}
          title="Añadir a la bolsa"
        >
          <Plus size={17} />
        </button>
      </div>
    </article>
  );
}
