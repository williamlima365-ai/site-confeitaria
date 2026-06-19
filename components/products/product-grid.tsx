import type { Product } from "@/data/products";
import { ProductCard } from "@/components/products/product-card";
import { Reveal } from "@/components/motion/reveal";

interface ProductGridProps {
  products: Product[];
  /** Quando true, anima cada card em sequência. */
  animated?: boolean;
}

/** Grade responsiva de produtos com bastante respiro. */
export function ProductGrid({ products, animated = true }: ProductGridProps) {
  if (products.length === 0) {
    return (
      <p className="py-16 text-center text-chocolate/60">
        Nenhum produto encontrado nesta categoria.
      </p>
    );
  }

  return (
    <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-2 sm:gap-x-6 sm:gap-y-10 lg:grid-cols-4">
      {products.map((product, i) =>
        animated ? (
          <Reveal key={product.id} delay={(i % 4) * 0.08}>
            <ProductCard product={product} />
          </Reveal>
        ) : (
          <ProductCard key={product.id} product={product} />
        )
      )}
    </div>
  );
}
