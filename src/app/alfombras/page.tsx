import type { Metadata } from "next";
import CollectionTemplate from "@/components/CollectionTemplate";
import { collections } from "@/lib/collections";

const collection = collections["alfombras"];

export const metadata: Metadata = {
  title: collection.name + " | KAR Textiles del Perú",
  description: collection.description,
};

export default function CollectionPage() {
  return <CollectionTemplate slug="alfombras" />;
}
