"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowDown, ArrowLeft, ArrowRight } from "lucide-react";

const campaigns = [
  {
    title: "Tierra",
    line: "Colección de alpaca",
    photo: "/images/campana/tierra.webp",
    alt: "Una ruana de alpaca camel frente a un muro de tierra iluminado por el sol",
    links: [
      { text: "Descubrir la colección", href: "/#coleccion" },
      { text: "Ver mujer", href: "/mujer" },
    ],
  },
  {
    title: "Altiplano",
    line: "Ponchos y punto",
    photo: "/images/campana/altiplano.webp",
    alt: "Poncho terracota y chompa azul de punto frente a la cordillera",
    links: [
      { text: "Ver hombre", href: "/hombre" },
      { text: "Ver mujer", href: "/mujer" },
    ],
  },
  {
    title: "Accesorios",
    line: "Detalles en alpaca",
    photo: "/images/fondo_kar.png",
    alt: "Gorro marfil de alpaca llevado con gafas oscuras",
    links: [{ text: "Ver accesorios", href: "/accesorios" }],
  },
];

export default function Hero() {
  const [index, setIndex] = useState(0);
  const campaign = campaigns[index];
  const move = (step: number) =>
    setIndex((current) => (current + step + campaigns.length) % campaigns.length);
  return (
    <section
      className={`campaign campaign-${index}`}
      aria-label="Campañas KAR"
      aria-roledescription="carrusel"
    >
      <Image
        key={campaign.photo}
        className="campaign-photo"
        src={campaign.photo}
        alt={campaign.alt}
        fill
        sizes="(max-width: 700px) 1150px, 100vw"
        quality={85}
        priority={index === 0}
      />
      <div className="wrap campaign-inner">
        <div className="campaign-copy" aria-live="polite">
          <p>{campaign.line}</p>
          <h1>{campaign.title}</h1>
          <div className="campaign-links">
            {campaign.links.map((link) => (
              <Link key={link.href} href={link.href}>
                {link.text}
                <ArrowRight size={15} />
              </Link>
            ))}
          </div>
        </div>
        <div className="campaign-footer">
          <a href="#colecciones" aria-label="Explorar las colecciones" className="campaign-down">
            <ArrowDown size={17} />
          </a>
          <div className="campaign-pager">
            <button onClick={() => move(-1)} aria-label="Colección anterior">
              <ArrowLeft size={16} />
            </button>
            <div className="campaign-dots">
              {campaigns.map((item, i) => (
                <button
                  key={item.title}
                  aria-label={`Ver campaña ${item.title}`}
                  aria-pressed={i === index}
                  onClick={() => setIndex(i)}
                >
                  <span />
                </button>
              ))}
            </div>
            <button onClick={() => move(1)} aria-label="Colección siguiente">
              <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
