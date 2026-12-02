import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

export default function AboutSection() {
  return (
    <section className="collection-story house-story" id="nosotros">
      <div className="story-visual">
        <Image
          src="/images/hero_banner.jpg"
          alt="Alpaca frente a la cordillera de los Andes"
          fill
          sizes="(max-width:700px) 100vw, 56vw"
        />
      </div>
      <div className="story-words">
        <p className="eyebrow">Nuestra historia</p>
        <h2>KAR en los Andes</h2>
        <p>
          Trabajamos con familias artesanas de Puno, Cusco y Arequipa. Sus tejidos dan forma a las prendas y
          las piezas para el hogar de KAR.
        </p>
        <a href="mailto:contacto@kar.pe" className="text-link">
          Escribir a KAR <ArrowUpRight size={15} />
        </a>
      </div>
    </section>
  );
}
