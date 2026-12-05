"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { Product } from "@/context/CartContext";
import ProductCard from "./ProductCard";
import styles from "./ProductShowcase.module.css";

interface ShowcaseProps {
  products: Product[];
  onInspect: (product: Product) => void;
  onExpand: () => void;
}

export default function ProductShowcase({ products, onInspect, onExpand }: ShowcaseProps) {
  const track = useRef<HTMLDivElement>(null);
  const [edges, setEdges] = useState({ start: true, end: true });

  useEffect(() => {
    const row = track.current;
    if (!row) return;
    const update = () => setEdges({
      start: row.scrollLeft <= 1,
      end: row.scrollLeft + row.clientWidth >= row.scrollWidth - 1,
    });
    const observer = new ResizeObserver(update);
    observer.observe(row);
    row.addEventListener("scroll", update, { passive: true });
    update();
    return () => {
      observer.disconnect();
      row.removeEventListener("scroll", update);
    };
  }, [products.length]);

  function move(direction: number) {
    const row = track.current;
    if (!row || row.children.length < 2) return;
    const step = row.children[1].getBoundingClientRect().left - row.children[0].getBoundingClientRect().left;
    row.scrollBy({ left: direction * step, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
  }

  return (
    <>
      <div className={styles.carousel}>
        <div ref={track} className={styles.track} aria-label="Productos destacados" role="region" tabIndex={0}>
          {products.map((product) => (
            <ProductCard key={product.id} product={product} showcase onInspect={() => onInspect(product)} />
          ))}
        </div>
        {!(edges.start && edges.end) && (
          <div className={styles.controls}>
            <button disabled={edges.start} onClick={() => move(-1)} aria-label="Producto anterior"><ChevronLeft /></button>
            <button disabled={edges.end} onClick={() => move(1)} aria-label="Producto siguiente"><ChevronRight /></button>
          </div>
        )}
      </div>
      <button className={styles.more} onClick={onExpand}>Ver más</button>
    </>
  );
}
