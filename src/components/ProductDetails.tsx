"use client";

import { useState } from "react";
import { ArrowUpRight, ChevronDown, ShoppingBag, X, ZoomIn, ZoomOut } from "lucide-react";
import type { Product } from "@/context/CartContext";
import { priceLabel, ProductImage } from "./ProductCard";

export default function ProductDetails({
  product,
  onClose,
  onAdd,
}: {
  product: Product;
  onClose: () => void;
  onAdd: () => void;
}) {
  const [zoomed, setZoomed] = useState(false);
  const ZoomIcon = zoomed ? ZoomOut : ZoomIn;
  const reduced = product.original_price && product.original_price > product.price;
  return (
    <div className="piece-detail">
      <button className="detail-close icon-button" aria-label="Cerrar detalle" onClick={onClose}>
        <X size={19} />
      </button>
      <button
        className="detail-photo"
        aria-label={zoomed ? "Reducir fotografía" : "Ampliar fotografía"}
        aria-pressed={zoomed}
        onClick={() => setZoomed(!zoomed)}
      >
        <ProductImage product={product} fullResolution sizes="(max-width: 700px) 100vw, 510px" />
        <span className="zoom-indicator">
          <ZoomIcon size={18} />
        </span>
      </button>
      <div className="detail-copy">
        <p className="eyebrow">{product.category}</p>
        <h2>{product.name}</h2>
        <div className="price">
          {priceLabel(product.price)}
          {reduced ? <del>{priceLabel(product.original_price!)}</del> : null}
        </div>
        {product.material && <p className="detail-material">{product.material}</p>}
        <button className="solid-link" onClick={onAdd}>
          <ShoppingBag size={17} />
          Añadir a la bolsa
        </button>
        {(!!product.colors?.length || !!product.sizes?.length) && (
          <dl className="piece-options">
            {!!product.colors?.length && (
              <div>
                <dt>Colores</dt>
                <dd>{product.colors.join(" · ")}</dd>
              </div>
            )}
            {!!product.sizes?.length && (
              <div>
                <dt>Tallas o medidas</dt>
                <dd>{product.sizes.join(" · ")}</dd>
              </div>
            )}
          </dl>
        )}
        {product.description && (
          <details className="piece-description">
            <summary>
              Descripción <ChevronDown size={15} />
            </summary>
            <p>{product.description}</p>
          </details>
        )}
        <a
          className="detail-enquiry"
          href={"mailto:ventas@kar.pe?subject=" + encodeURIComponent("Consulta sobre " + product.name)}
        >
          Consultar por esta pieza <ArrowUpRight size={14} />
        </a>
      </div>
    </div>
  );
}
