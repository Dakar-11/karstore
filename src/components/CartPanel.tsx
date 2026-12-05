"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowUpRight, Minus, Plus, ShoppingBag, X } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { priceLabel, ProductImage } from "./ProductCard";

import { salesPhone } from "@/lib/contact";

export default function CartPanel() {
  const { state, totalItems, totalPrice, removeFromCart, updateQuantity, dispatch } = useCart();
  const panel = useRef<HTMLDialogElement>(null);
  const close = () => dispatch({ type: "CLOSE_CART" });

  useEffect(() => {
    if (state.isOpen && !panel.current?.open) panel.current?.showModal();
    if (!state.isOpen && panel.current?.open) panel.current?.close();
  }, [state.isOpen]);

  const body = [
    "¡Hola, KAR! Quiero comprar estas piezas:",
    "",
    ...state.items.map((item) => {
      const name = [item.name, item.selectedColor, item.selectedSize].filter(Boolean).join(" · ");
      return `${item.quantity} × ${name} — ${priceLabel(item.price * item.quantity, 2)}`;
    }),
    "",
    "Subtotal: " + priceLabel(totalPrice, 2),
    "¿Me confirman la disponibilidad y las opciones de entrega?",
  ].join("\n");
  const orderLink = `https://wa.me/${salesPhone}?text=${encodeURIComponent(body)}`;

  return (
    <dialog
      ref={panel}
      className="drawer bag-drawer"
      aria-labelledby="bag-title"
      onCancel={close}
      onClick={(e) => {
        if (e.target === e.currentTarget) close();
      }}
    >
      <div className="drawer-content">
        <div className="drawer-head">
          <h2 id="bag-title">
            Mi bolsa <small>({totalItems})</small>
          </h2>
          <button className="icon-button" aria-label="Cerrar bolsa" onClick={close}>
            <X size={21} />
          </button>
        </div>
        {!totalItems ? (
          <div className="empty-bag">
            <ShoppingBag size={34} strokeWidth={1} />
            <h3>Tu bolsa está vacía</h3>
            <Link className="solid-link" href="/#coleccion" onClick={close}>
              Explorar el catálogo <ArrowUpRight size={16} />
            </Link>
          </div>
        ) : (
          <>
            <div className="shipping-note">
              {totalPrice >= 299
                ? "Tu bolsa tiene envío gratis en Perú."
                : `Faltan ${priceLabel(299 - totalPrice)} para el envío gratis en Perú.`}
              <progress max={299} value={Math.min(totalPrice, 299)} aria-label="Progreso para envío gratis" />
            </div>
            <ul className="bag-items">
              {state.items.map((item) => (
                <li key={item.id}>
                  <div className="bag-photo">
                    <ProductImage product={item} sizes="82px" />
                  </div>
                  <div className="bag-item-body">
                    <p className="piece-category">{item.category}</p>
                    <h3>{item.name}</h3>
                    <div className="bag-item-bottom">
                      <div className="stepper">
                        <button
                          aria-label={"Reducir cantidad de " + item.name}
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        >
                          <Minus size={12} />
                        </button>
                        <span>{item.quantity}</span>
                        <button
                          aria-label={"Aumentar cantidad de " + item.name}
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        >
                          <Plus size={12} />
                        </button>
                      </div>
                      <span className="price">{priceLabel(item.price * item.quantity)}</span>
                    </div>
                  </div>
                  <button
                    className="remove-item"
                    onClick={() => removeFromCart(item.id)}
                    aria-label={"Quitar " + item.name}
                  >
                    <X size={15} />
                  </button>
                </li>
              ))}
            </ul>
            <div className="bag-summary">
              <div>
                <span>Subtotal</span>
                <strong>{priceLabel(totalPrice)}</strong>
              </div>
              <p>Consulta con el taller para confirmar disponibilidad y entrega.</p>
              <a
                className="solid-link"
                href={orderLink}
                target="_blank"
                rel="noopener noreferrer"
              >
                Pedir por WhatsApp <ArrowUpRight size={16} />
              </a>
              <button className="text-link" onClick={close}>
                Seguir comprando
              </button>
            </div>
          </>
        )}
      </div>
    </dialog>
  );
}
