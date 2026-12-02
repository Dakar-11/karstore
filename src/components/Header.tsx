"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  ChevronRight,
  Menu,
  Search,
  ShoppingBag,
  X,
} from "lucide-react";
import { useCart } from "@/context/CartContext";
import { collections, collectionSlugs } from "@/lib/collections";
import { Wordmark } from "./Brand";
import CartPanel from "./CartPanel";

const clothing = ["mujer", "hombre", "accesorios"] as const;
const homeCollections = ["alfombras", "pieles-curtidas"] as const;
const links = collectionSlugs.map((slug) => ({ label: collections[slug].name, href: "/" + slug }));

export default function Header() {
  const path = usePathname();
  const router = useRouter();
  const menu = useRef<HTMLDialogElement>(null);
  const search = useRef<HTMLDialogElement>(null);
  const field = useRef<HTMLInputElement>(null);
  const banner = useRef<HTMLDivElement>(null);
  const header = useRef<HTMLElement>(null);
  const houseButton = useRef<HTMLButtonElement>(null);
  const houseLinks = useRef<HTMLElement>(null);
  const [pinned, setPinned] = useState(false);
  const [houseOpen, setHouseOpen] = useState(false);
  const { totalItems, dispatch } = useCart();
  const home = path === "/";

  useEffect(() => {
    if (!home || !banner.current) return;
    const observer = new IntersectionObserver(([entry]) => setPinned(!entry.isIntersecting));
    observer.observe(banner.current);
    return () => observer.disconnect();
  }, [home]);

  useEffect(() => {
    if (!houseOpen) return;
    const dismiss = (event: PointerEvent) => {
      if (!header.current?.contains(event.target as Node)) setHouseOpen(false);
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setHouseOpen(false);
        houseButton.current?.focus();
      }
    };
    const mobile = window.matchMedia("(max-width: 840px)");
    const resize = () => {
      if (mobile.matches) setHouseOpen(false);
    };
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("keydown", escape);
    mobile.addEventListener("change", resize);
    return () => {
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("keydown", escape);
      mobile.removeEventListener("change", resize);
    };
  }, [houseOpen]);

  return (
    <>
      <a className="skip-link" href="#principal">
        Ir al contenido
      </a>
      <div ref={banner} className="shipping-banner">
        Envío gratis en Perú desde S/ 299
      </div>
      <header
        ref={header}
        className={"masthead" + (home ? " masthead-overlay" : "")}
        data-transparent={home && !pinned && !houseOpen}
        onBlur={(event) => {
          if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setHouseOpen(false);
        }}
      >
        <div className="wrap masthead-main">
          <button
            className="mobile-menu icon-button"
            aria-label="Abrir menú"
            onClick={() => menu.current?.showModal()}
          >
            <Menu size={21} />
          </button>
          <Link className="masthead-brand" href="/" aria-label="KAR, inicio">
            <Wordmark />
          </Link>
          <nav className="store-nav" aria-label="Colecciones">
            {clothing.map((slug) => (
              <Link key={slug} href={"/" + slug} aria-current={path === "/" + slug ? "page" : undefined}>
                {collections[slug].name}
              </Link>
            ))}
            <button
              ref={houseButton}
              className="house-toggle"
              aria-expanded={houseOpen}
              aria-controls="house-navigation"
              onClick={() => setHouseOpen(!houseOpen)}
              onKeyDown={(event) => {
                if (event.key === "ArrowDown" || (houseOpen && event.key === "Tab" && !event.shiftKey)) {
                  event.preventDefault();
                  setHouseOpen(true);
                  requestAnimationFrame(() =>
                    houseLinks.current?.querySelector<HTMLAnchorElement>("a")?.focus(),
                  );
                }
              }}
            >
              Casa <ChevronDown size={12} />
            </button>
            <Link href="/#coleccion">La colección</Link>
            <Link href="/#nosotros">Mundo KAR</Link>
          </nav>
          <div className="masthead-actions">
            <button
              aria-label="Buscar en KAR"
              onClick={() => {
                setHouseOpen(false);
                search.current?.showModal();
                field.current?.focus();
              }}
            >
              <Search size={19} />
              <span>Buscar</span>
            </button>
            <button
              aria-label={`Abrir bolsa, ${totalItems} piezas`}
              onClick={() => {
                setHouseOpen(false);
                dispatch({ type: "OPEN_CART" });
              }}
            >
              <ShoppingBag size={19} />
              <span>Bolsa</span>
              <small>({totalItems})</small>
            </button>
          </div>
        </div>
        <nav
          ref={houseLinks}
          id="house-navigation"
          className="house-navigation"
          hidden={!houseOpen}
          aria-label="Casa KAR"
        >
          <div className="wrap house-navigation-inner">
            <div>
              <p className="eyebrow">Casa KAR</p>
              {homeCollections.map((slug) => (
                <Link key={slug} href={"/" + slug} onClick={() => setHouseOpen(false)}>
                  {collections[slug].name}
                  <ArrowUpRight size={17} />
                </Link>
              ))}
            </div>
            <Link
              href="/alfombras"
              className="house-nav-photo"
              aria-label="Explorar alfombras"
              onClick={() => setHouseOpen(false)}
            >
              <Image src="/images/campana/casa.webp" alt="" fill sizes="440px" />
            </Link>
          </div>
        </nav>
      </header>
      <dialog
        ref={search}
        className="search-sheet"
        aria-label="Buscar en el catálogo"
        onClick={(e) => {
          if (e.target === e.currentTarget) search.current?.close();
        }}
      >
        <div className="wrap search-sheet-inner">
          <div className="search-top">
            <label htmlFor="catalog-search">Buscar en KAR</label>
            <button
              className="icon-button"
              aria-label="Cerrar búsqueda"
              onClick={() => search.current?.close()}
            >
              <X size={19} />
            </button>
          </div>
          <form
            action="/buscar"
            onSubmit={(event) => {
              event.preventDefault();
              const q = field.current?.value.trim();
              if (!q) {
                field.current?.focus();
                return;
              }
              search.current?.close();
              router.push("/buscar?q=" + encodeURIComponent(q));
            }}
          >
            <Search size={20} />
            <input
              id="catalog-search"
              name="q"
              type="search"
              ref={field}
              placeholder="Nombre, material o color"
              required
              maxLength={160}
            />
            <button aria-label="Ver resultados">
              <ArrowRight size={21} />
            </button>
          </form>
          <nav className="search-collections" aria-label="Explorar colecciones">
            {links.map((link) => (
              <Link key={link.href} href={link.href} onClick={() => search.current?.close()}>
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      </dialog>
      <dialog
        ref={menu}
        className="drawer menu-drawer"
        aria-label="Menú principal"
        onClick={(e) => {
          if (e.target === e.currentTarget) menu.current?.close();
        }}
      >
        <div className="drawer-content">
          <div className="drawer-head">
            <Wordmark />
            <button className="icon-button" aria-label="Cerrar menú" onClick={() => menu.current?.close()}>
              <X />
            </button>
          </div>
          <nav aria-label="Navegación móvil">
            {[
              ...links,
              { label: "Toda la colección", href: "/#coleccion" },
              { label: "Mundo KAR", href: "/#nosotros" },
              { label: "Contacto", href: "#contacto" },
            ].map((link) => (
              <Link key={link.href} href={link.href} onClick={() => menu.current?.close()}>
                {link.label}
                <ChevronRight size={16} />
              </Link>
            ))}
          </nav>
        </div>
      </dialog>
      <CartPanel />
    </>
  );
}
