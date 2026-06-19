import Link from "next/link";
import { cn } from "@/lib/utils";
import { getFeaturedProducts } from "@/data/products";
import { SectionHeading } from "@/components/section-heading";
import { ProductGrid } from "@/components/products/product-grid";
import { buttonVariants } from "@/components/ui/button";

/** Produtos em destaque — grade dos itens marcados como `featured`. */
export function FeaturedProducts() {
  const featured = getFeaturedProducts().slice(0, 8);

  return (
    <section className="border-y border-border bg-sand/40">
      <div className="container py-20 lg:py-28">
        <SectionHeading
          eyebrow="Seleção da casa"
          title="Nossos favoritos"
          description="Uma curadoria das criações mais queridas pelos nossos clientes."
        />

        <div className="mt-14">
          <ProductGrid products={featured} />
        </div>

        <div className="mt-12 text-center">
          <Link
            href="/produtos"
            className={cn(buttonVariants({ variant: "gold", size: "lg" }))}
          >
            Ver todos os produtos
          </Link>
        </div>
      </div>
    </section>
  );
}
