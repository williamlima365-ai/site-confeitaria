"use client";

import { useState } from "react";
import { MessageCircle } from "lucide-react";
import type { Product } from "@/data/products";
import { cn, formatPrice } from "@/lib/utils";
import { whatsappLink } from "@/lib/whatsapp";
import { buttonVariants } from "@/components/ui/button";

/**
 * Coluna de compra do produto: preço, opções (tamanho/sabor) e o botão
 * "Encomendar no WhatsApp", que monta a mensagem com as opções escolhidas.
 */
export function ProductOrder({ product }: { product: Product }) {
  // Guarda a escolha de cada grupo de opções (ex.: { Tamanho: "20 cm" }).
  const [selected, setSelected] = useState<Record<string, string>>({});

  const message = buildMessage(product, selected);

  return (
    <div>
      <p className="text-2xl text-chocolate">
        {product.priceNote && (
          <span className="text-base text-chocolate/50">
            {product.priceNote}{" "}
          </span>
        )}
        <span className="font-medium">{formatPrice(product.price)}</span>
      </p>

      <p className="mt-5 leading-relaxed text-chocolate/70">
        {product.longDescription}
      </p>

      {/* Opções de personalização */}
      {product.options?.map((option) => (
        <div key={option.label} className="mt-8">
          <p className="text-sm font-medium text-chocolate">{option.label}</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {option.values.map((value) => {
              const active = selected[option.label] === value;
              return (
                <button
                  key={value}
                  type="button"
                  onClick={() =>
                    setSelected((prev) => ({ ...prev, [option.label]: value }))
                  }
                  aria-pressed={active}
                  className={cn(
                    "rounded-full border px-4 py-2 text-sm transition-colors",
                    active
                      ? "border-gold bg-gold text-cream"
                      : "border-border text-chocolate/70 hover:border-gold"
                  )}
                >
                  {value}
                </button>
              );
            })}
          </div>
        </div>
      ))}

      {/* CTA WhatsApp */}
      <a
        href={whatsappLink(message)}
        target="_blank"
        rel="noopener noreferrer"
        className={cn(buttonVariants({ variant: "primary", size: "lg" }), "mt-10 w-full sm:w-auto")}
      >
        <MessageCircle className="size-5" />
        Encomendar no WhatsApp
      </a>

      <p className="mt-4 text-xs text-chocolate/50">
        Você será direcionado ao WhatsApp com uma mensagem pronta. Sem
        compromisso — combinamos os detalhes por lá.
      </p>
    </div>
  );
}

/** Monta a mensagem do WhatsApp com o produto e as opções escolhidas. */
function buildMessage(
  product: Product,
  selected: Record<string, string>
): string {
  const chosen = Object.entries(selected)
    .map(([label, value]) => `${label}: ${value}`)
    .join(", ");

  const base = `Olá! Tenho interesse no produto "${product.name}".`;
  return chosen ? `${base} (${chosen})` : base;
}
