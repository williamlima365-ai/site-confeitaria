import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import type { Product } from "@/data/products";
import { formatPrice } from "@/lib/utils";

/**
 * Card de produto: foto em destaque, nome em serifada, preço discreto.
 * Bastante margem e sombra suave no hover.
 */
export function ProductCard({ product }: { product: Product }) {
  return (
    <Link
      href={`/produtos/${product.slug}`}
      className="group flex flex-col"
      aria-label={`Ver detalhes de ${product.name}`}
    >
      {/* Foto protagonista */}
      <div className="relative aspect-[4/5] overflow-hidden rounded-lg bg-sand">
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <span className="absolute right-3 top-3 inline-flex size-9 items-center justify-center rounded-full bg-cream/90 text-chocolate opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          <ArrowUpRight className="size-4" />
        </span>
      </div>

      {/* Texto */}
      <div className="mt-3 flex flex-1 flex-col sm:mt-4">
        <h3 className="font-serif text-base leading-snug text-chocolate transition-colors group-hover:text-gold sm:text-xl">
          {product.name}
        </h3>
        <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-chocolate/60 sm:text-sm">
          {product.description}
        </p>
        <p className="mt-2 text-sm text-chocolate/80 sm:mt-3">
          {product.priceNote && (
            <span className="text-chocolate/50">{product.priceNote} </span>
          )}
          <span className="font-medium">{formatPrice(product.price)}</span>
        </p>
      </div>
    </Link>
  );
}
