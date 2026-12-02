import type { Metadata } from "next";
import "./globals.css";
import { CartProvider } from "@/context/CartContext";

export const metadata: Metadata = {
  title: "KAR | Textiles de alpaca del Perú",
  description:
    "Ponchos, prendas de punto, accesorios y textiles para la casa. Explora las colecciones de alpaca de KAR, hechas en Perú.",
  keywords:
    "alpaca, artesanías, Perú, alfombras alpaca, gorros baby alpaca, pantuflas cuero alpaca, poncho, bufanda, manta, hecho a mano",
  openGraph: {
    title: "KAR | Textiles de alpaca del Perú",
    description:
      "Prendas y textiles de alpaca hechos a mano en Perú.",
    type: "website",
    locale: "es_PE",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body>
        <CartProvider>{children}</CartProvider>
      </body>
    </html>
  );
}
