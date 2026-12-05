import { salesPhone, salesPhoneLabel } from "@/lib/contact";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { collections, collectionSlugs } from "@/lib/collections";
import { Wordmark } from "./Brand";
import Newsletter from "./Newsletter";

export default function Footer() {
  return (
    <footer id="contacto" className="site-footer">
      <div className="wrap">
        <div className="footer-main">
          <div className="footer-brand">
            <Link href="/" aria-label="KAR, volver al inicio">
              <Wordmark />
            </Link>
            <p>Alpaca peruana</p>
            <span>Cusco y Lima, Perú</span>
          </div>
          <nav aria-label="Colecciones al pie">
            <h2>Colecciones</h2>
            {collectionSlugs.map((slug) => (
              <Link key={slug} href={"/" + slug}>
                {collections[slug].name}
              </Link>
            ))}
          </nav>
          <div className="footer-contact">
            <h2>Atención al cliente</h2>
            <Link href="/mundo-kar">Mundo KAR</Link>
            <a href="mailto:contacto@kar.pe">
              contacto@kar.pe <ArrowUpRight size={12} />
            </a>
            <a href="mailto:ventas@kar.pe">
              Ventas mayoristas <ArrowUpRight size={12} />
            </a>
            <a href={`tel:+${salesPhone}`}>{salesPhoneLabel}</a>
          </div>
          <Newsletter />
        </div>
        <div className="footer-end">
          <span>© {new Date().getFullYear()} KAR</span>
          <span>Español · PEN S/</span>
        </div>
      </div>
    </footer>
  );
}
