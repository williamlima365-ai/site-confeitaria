import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ChevronRight } from "lucide-react";
import {
  products,
  getProductBySlug,
  getCategory,
  getProductsByCategory,
} from "@/data/products";
import { ProductOrder } from "@/components/products/product-order";
import { ProductGrid } from "@/components/products/product-grid";
import { SectionHeading } from "@/components/section-heading";

// Gera as páginas estáticas de todos os produtos no build.
export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

// SEO dinâmico por produto.
export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const product = getProductBySlug(params.slug);
  if (!product) return { title: "Produto não encontrado" };

  return {
    title: product.name,
    description: product.description,
    openGraph: {
      title: product.name,
      description: product.description,
      images: [{ url: product.image }],
    },
  };
}

export default function ProdutoPage({ params }: { params: { slug: string } }) {
  const product = getProductBySlug(params.slug);
  if (!product) notFound();

  const category = getCategory(product.category);
  // Produtos relacionados (mesma categoria, exceto o atual).
  const related = getProductsByCategory(product.category)
    .filter((p) => p.id !== product.id)
    .slice(0, 4);

  // Galeria: imagem principal + extras (se houver).
  const gallery = [product.image, ...(product.gallery ?? [])];

  return (
    <div className="container py-12 lg:py-16">
      {/* Breadcrumb */}
      <nav
        aria-label="Trilha de navegação"
        className="flex items-center gap-1.5 text-sm text-chocolate/50"
      >
        <Link href="/produtos" className="transition-colors hover:text-gold">
          Produtos
        </Link>
        <ChevronRight className="size-3.5" />
        {category && (
          <>
            <Link
              href={`/produtos?categoria=${category.slug}`}
              className="transition-colors hover:text-gold"
            >
              {category.name}
            </Link>
            <ChevronRight className="size-3.5" />
          </>
        )}
        <span className="text-chocolate/80">{product.name}</span>
      </nav>

      <div className="mt-8 grid gap-10 lg:grid-cols-2 lg:gap-16">
        {/* Galeria */}
        <div>
          <div className="relative aspect-[4/5] overflow-hidden rounded-lg bg-sand">
            <Image
              src={gallery[0]}
              alt={product.name}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
          {gallery.length > 1 && (
            <div className="mt-4 grid grid-cols-4 gap-3">
              {gallery.slice(0, 4).map((src, i) => (
                <div
                  key={i}
                  className="relative aspect-square overflow-hidden rounded bg-sand"
                >
                  <Image
                    src={src}
                    alt={`${product.name} — foto ${i + 1}`}
                    fill
                    sizes="20vw"
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Informações + pedido */}
        <div>
          {category && (
            <p className="eyebrow mb-2">{category.name}</p>
          )}
          <h1 className="font-serif text-3xl leading-tight text-chocolate sm:text-4xl">
            {product.name}
          </h1>
          <div className="mt-6">
            <ProductOrder product={product} />
          </div>
        </div>
      </div>

      {/* Relacionados */}
      {related.length > 0 && (
        <section className="mt-24">
          <SectionHeading
            eyebrow="Você também pode gostar"
            title="Da mesma coleção"
            align="left"
          />
          <div className="mt-10">
            <ProductGrid products={related} />
          </div>
        </section>
      )}
    </div>
  );
}
