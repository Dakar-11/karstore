import type { Product } from "@/context/CartContext";

export const collections = {
  mujer: {
    name: "Mujer",
    description:
      "Ponchos que caen sobre los hombros, chalinas ligeras y prendas de punto para vestir en capas.",
    image: "/images/editorial_hero.jpg",
    alt: "Ruana a rayas con flecos llevada sobre una camisa blanca",
    caption: "Ruanas y ponchos",
    material: "La caída de la alpaca",
    note: "En una ruana, el tejido queda abierto a los lados. Se puede llevar suelto sobre los hombros o cruzar uno de sus extremos para abrigar el cuello.",
  },
  hombre: {
    name: "Hombre",
    description: "Chompas de punto, ponchos de corte recto y bufandas de alpaca para el abrigo diario.",
    image: "/images/campana/punto.webp",
    alt: "Chompa azul marino de punto trenzado sobre una camisa cruda",
    caption: "Prendas de punto",
    material: "El punto trenzado",
    note: "Las trenzas del delantero se forman al cruzar grupos de puntos. Ese cruce dibuja líneas en relieve que se aprecian mejor con la luz de lado.",
  },
  alfombras: {
    name: "Alfombras",
    description:
      "Alfombras, tapices y mantas para la casa. Rombos, franjas y flecos en los tonos de la tierra.",
    image: "/images/campana/casa.webp",
    alt: "Alfombra en tonos tierra extendida junto a una ventana",
    caption: "Textiles para la casa",
    material: "Leer el dibujo",
    note: "En las alfombras de la colección, los rombos y las franjas se repiten de un extremo al otro. Los flecos dejan a la vista los hilos que sostienen el tejido.",
  },
  accesorios: {
    name: "Accesorios",
    description:
      "Bufandas de espiga, gorros de punto, guantes y pantuflas. Pequeñas piezas de abrigo para llevar a diario.",
    image: "/images/editorial_texture.jpg",
    alt: "Flecos y punto en espiga de una bufanda camel",
    caption: "Bufandas y complementos",
    material: "El dibujo en espiga",
    note: "En la bufanda camel, las diagonales del tejido cambian de sentido y forman pequeñas espigas. Los hilos se prolongan en los extremos para dar paso a los flecos.",
  },
  "pieles-curtidas": {
    name: "Pieles curtidas",
    description:
      "Pieles de alpaca de pelo largo y cojines para el hogar, en tonos que van del marfil al camel.",
    image: "/images/fibra-marfil.webp",
    alt: "Detalle del pelo de alpaca en tono marfil",
    caption: "Piel de alpaca",
    material: "La dirección del pelo",
    note: "Una misma piel cambia de tono al pasar la mano sobre ella. La orientación del pelo y la luz de la habitación hacen visibles esos matices.",
  },
} as const;

export type CollectionSlug = keyof typeof collections;
export const collectionSlugs = Object.keys(collections) as CollectionSlug[];

const apparelCategories: Record<"mujer" | "hombre", string[]> = {
  mujer: ["ponchos", "bufandas", "sweaters", "gorros"],
  hombre: ["sweaters", "ponchos", "bufandas", "accesorios"],
};

export function matchesCollection(product: Product, slug: CollectionSlug) {
  const category = product.category.toLowerCase();
  const branch = product.branch?.toLowerCase().replace(/\s+/g, "-");
  const tags = product.tags?.map((tag) => tag.toLowerCase()) ?? [];
  if (branch === slug || tags.includes(slug)) return true;

  switch (slug) {
    case "pieles-curtidas":
      return category.includes("piel") || tags.some((tag) => tag.includes("piel"));
    case "alfombras":
      return (
        ["alfombras", "mantas", "tapices"].includes(category) ||
        (tags.includes("hogar") && !category.includes("piel") && branch !== "pieles-curtidas")
      );
    case "accesorios":
      return ["accesorios", "bufandas", "gorros", "calzado", "guantes"].some(
        (type) => category === type || tags.includes(type),
      );
    default:
      if (
        ["alfombras", "mantas", "tapices"].includes(category) ||
        category.includes("piel") ||
        branch === "alfombras" ||
        branch === "pieles-curtidas" ||
        tags.includes("hogar")
      )
        return false;
      if (product.gender) return product.gender === slug || product.gender === "unisex";
      if (branch === "mujer" || branch === "hombre") return false;
      return branch === "unisex" || apparelCategories[slug].includes(category);
  }
}
