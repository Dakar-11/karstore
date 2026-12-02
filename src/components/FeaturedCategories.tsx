import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { collections } from "@/lib/collections";

export default function FeaturedCategories() {
  return (
    <section className="wrap collection-directory" id="colecciones" aria-labelledby="directory-heading">
      <div className="retail-heading">
        <h2 id="directory-heading">Las colecciones</h2>
        <Link href="/#coleccion">
          Ver todas las piezas <ArrowRight size={15} />
        </Link>
      </div>
      <div className="lookbook">
        {(["mujer", "hombre", "accesorios"] as const).map((slug) => {
          const collection = collections[slug];
          return (
            <Link key={slug} href={"/" + slug} className={"lookbook-tile tile-" + slug}>
              <Image src={collection.image} alt={collection.alt} fill sizes="(max-width: 700px) 72vw, 32vw" />
              <span>
                {collection.name}
                <ArrowUpRight size={20} aria-hidden />
              </span>
            </Link>
          );
        })}
      </div>
    </section>
  );
}

export function HomeTextiles() {
  return (
    <section className="house-campaign" aria-labelledby="house-title">
      <Image
        src="/images/campana/casa.webp"
        alt="Alfombra de rombos y piel de alpaca junto a una ventana"
        fill
        sizes="(max-width:700px) 850px, 100vw"
      />
      <div className="wrap">
        <h2 id="house-title">Casa KAR</h2>
        <div>
          <Link href="/alfombras">
            Alfombras <ArrowUpRight size={16} />
          </Link>
          <Link href="/pieles-curtidas">
            Pieles curtidas <ArrowUpRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}
