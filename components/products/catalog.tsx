"use client";

import { useMemo, useState } from "react";
import { cn } from "@/lib/utils";
import {
  categories,
  products as allProducts,
  type CategorySlug,
} from "@/data/products";
import { ProductGrid } from "@/components/products/product-grid";

type Filter = "todos" | CategorySlug;

/**
 * Catálogo filtrável por categoria (client component).
 * O estado de filtro vive aqui; a grade é re-renderizada conforme a seleção.
 */
export function Catalog({ initialCategory }: { initialCategory?: Filter }) {
  const [filter, setFilter] = useState<Filter>(initialCategory ?? "todos");

  const filtered = useMemo(() => {
    if (filter === "todos") return allProducts;
    return allProducts.filter((p) => p.category === filter);
  }, [filter]);

  const tabs: { value: Filter; label: string }[] = [
    { value: "todos", label: "Todos" },
    ...categories.map((c) => ({ value: c.slug as Filter, label: c.name })),
  ];

  return (
    <div>
      {/* Filtros */}
      <div className="mb-12 flex flex-wrap justify-center gap-2">
        {tabs.map((tab) => {
          const active = filter === tab.value;
          return (
            <button
              key={tab.value}
              type="button"
              onClick={() => setFilter(tab.value)}
              aria-pressed={active}
              className={cn(
                "rounded-full border px-5 py-2 text-sm font-sans transition-colors",
                active
                  ? "border-gold bg-gold text-cream"
                  : "border-border text-chocolate/70 hover:border-gold hover:text-gold"
              )}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* key força a re-animação ao trocar de filtro */}
      <ProductGrid key={filter} products={filtered} />
    </div>
  );
}
