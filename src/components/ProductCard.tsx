"use client";

import Image from "next/image";
import styles from "./ProductShowcase.module.css";
import { Heart, Plus } from "lucide-react";
import { useState } from "react";
import { type Product, useCart } from "@/context/CartContext";

export const priceLabel = (price: number, minimumFractionDigits = Number.isInteger(price) ? 0 : 2) =>
  "S/ " +
  price.toLocaleString("es-PE", {
    minimumFractionDigits,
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

interface ProductCardProps {
  product: Product;
  onInspect: () => void;
  showcase?: boolean;
}

export default function ProductCard({ product, onInspect, showcase = false }: ProductCardProps) {
  const { addToCart } = useCart();
  const [saved, setSaved] = useState(false);
  const original = product.original_price;
  const reduced = original != null && original > product.price;
  const badge = reduced
    ? Math.round((1 - product.price / original) * 100) + "% DTO"
    : product.badge === "NEW" ? "Nuevo" : product.badge;

  return (
    <article className={styles.card} id={`product-${product.id}`}>
      <div className={styles.media}>
        <button className={styles.photo} onClick={onInspect} aria-label={"Ver detalles de " + product.name}>
          <ProductImage product={product} sizes="(max-width: 700px) 48vw, (max-width: 1000px) 32vw, 25vw" />
          {badge && <span className={styles.badge} data-sale={reduced}>{badge}</span>}
        </button>
        {!showcase && (
          <div className={styles.actions}>
            <button aria-pressed={saved} aria-label={"Marcar como favorito " + product.name} onClick={() => setSaved(!saved)}>
              <Heart size={16} fill={saved ? "currentColor" : "none"} />
            </button>
            <button onClick={() => addToCart(product)} aria-label={"Añadir a la bolsa " + product.name}>
              <Plus size={17} />
            </button>
          </div>
        )}
      </div>
      <div className={styles.caption}>
        <h3><button onClick={onInspect}>{product.name}</button></h3>
        <p className={styles.prices}>
          <span>{priceLabel(product.price, 2)}</span>
          {reduced && <del>{priceLabel(original, 2)}</del>}
        </p>
      </div>
    </article>
  );
}
