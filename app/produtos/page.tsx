import type { Metadata } from "next";
import { categories, type CategorySlug } from "@/data/products";
import { Catalog } from "@/components/products/catalog";
import { SectionHeading } from "@/components/section-heading";

export const metadata: Metadata = {
  title: "Produtos",
  description:
    "Conheça nossa coleção de bolos artesanais, doces finos e criações para datas especiais. Encomende pelo WhatsApp.",
};

// Slugs válidos para validar o parâmetro ?categoria=
const validSlugs = categories.map((c) => c.slug);

export default function ProdutosPage({
  searchParams,
}: {
  searchParams: { categoria?: string };
}) {
  // Pré-seleciona a categoria quando vem das coleções da Home.
  const categoria = searchParams.categoria;
  const initialCategory =
    categoria && validSlugs.includes(categoria as CategorySlug)
      ? (categoria as CategorySlug)
      : undefined;

  return (
    <div className="container py-16 lg:py-24">
      <SectionHeading
        eyebrow="Catálogo"
        title="Nossas criações"
        description="Cada item é feito à mão, em pequenas quantidades. Escolha o seu favorito e encomende pelo WhatsApp."
      />
      <div className="mt-14">
        <Catalog initialCategory={initialCategory} />
      </div>
    </div>
  );
}
