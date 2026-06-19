import Image from "next/image";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";
import { whatsappLink, CUSTOM_ORDER_MESSAGE } from "@/lib/whatsapp";
import { Reveal } from "@/components/motion/reveal";

/**
 * Encomendas personalizadas — bloco de contraste escuro convidando
 * para festas/eventos, com CTA que abre o WhatsApp.
 */
export function CustomOrders() {
  return (
    <section className="relative overflow-hidden bg-chocolate-dark">
      {/* Imagem de fundo: mesa de doces para festas/eventos */}
      <Image
        src="/images/secoes/encomendas-festas.jpg"
        alt=""
        aria-hidden
        fill
        sizes="100vw"
        className="object-cover"
      />
      {/* Overlay escuro para garantir contraste do texto sobre a imagem */}
      <div className="absolute inset-0 bg-chocolate-dark/70" />
      <div className="container relative py-20 lg:py-28">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <p className="eyebrow mb-3 text-gold-light">
              Festas & Eventos
            </p>
            <h2 className="font-serif text-3xl leading-tight text-cream sm:text-4xl lg:text-5xl">
              Encomendas personalizadas para os seus momentos
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-cream/70">
              Aniversários, casamentos, confraternizações. Criamos doces sob
              medida — do sabor ao acabamento — para tornar a sua celebração
              inesquecível. Conte sua ideia e cuidamos do resto.
            </p>
            <a
              href={whatsappLink(CUSTOM_ORDER_MESSAGE)}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(buttonVariants({ variant: "goldSolid", size: "lg" }), "mt-8")}
            >
              Solicitar orçamento no WhatsApp
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
