import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ChevronRight } from "lucide-react";
import { collections, type CollectionSlug } from "@/lib/collections";
import Header from "./Header";
import Footer from "./Footer";
import Catalog from "./Catalog";

export default function CollectionTemplate({ slug }: { slug: CollectionSlug }) {
  const collection = collections[slug];
  const cover =
    slug === "mujer"
      ? "/images/campana/tierra.webp"
      : slug === "accesorios"
        ? "/images/fondo_kar.png"
        : collection.image;
  return (
    <>
      <Header />
      <main id="principal">
        <header className={"collection-cover cover-" + slug}>
          <Image src={cover} alt="" fill priority sizes="(max-width:700px) 760px, 100vw" />
          <div className="wrap collection-cover-inner">
            <nav className="crumbs" aria-label="Ruta de navegación">
              <Link href="/">Inicio</Link>
              <ChevronRight size={11} />
              <span>{collection.name}</span>
            </nav>
            <div>
              <p>{collection.caption}</p>
              <h1>{collection.name}</h1>
            </div>
          </div>
        </header>
        <Catalog slug={slug} />
        <section id="sobre-el-tejido" className={"collection-story story-" + slug}>
          <div className="story-visual">
            <Image
              src={slug === "alfombras" ? "/images/alpaca_rug.jpg" : collection.image}
              alt={collection.alt}
              fill
              sizes="(max-width:700px) 100vw, 56vw"
            />
          </div>
          <div className="story-words">
            <h2>{collection.material}</h2>
            <p>{collection.note}</p>
            <a
              className="text-link"
              href={`mailto:ventas@kar.pe?subject=${encodeURIComponent("Consulta sobre la colección " + collection.name)}`}
            >
              Consultar por una pieza <ArrowUpRight size={15} />
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
