import Link from "next/link";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";
import { whatsappLink, ORDER_MESSAGE } from "@/lib/whatsapp";
import { Reveal } from "@/components/motion/reveal";

/** CTA final antes do rodapé. */
export function FinalCta() {
  return (
    <section className="bg-cream">
      <div className="container pb-24 pt-4">
        <Reveal>
          <div className="relative overflow-hidden rounded-2xl bg-chocolate px-8 py-16 text-center sm:px-16">
            {/* Linha dourada decorativa fina */}
            <div className="mx-auto mb-6 h-px w-16 bg-gold" />
            <h2 className="font-serif text-3xl text-cream sm:text-4xl lg:text-5xl">
              Pronto para adoçar o seu momento?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-cream/70">
              Faça sua encomenda pelo WhatsApp e receba um atendimento próximo,
              do primeiro contato à entrega.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <a
                href={whatsappLink(ORDER_MESSAGE)}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(buttonVariants({ variant: "goldSolid", size: "lg" }))}
              >
                Encomendar pelo WhatsApp
              </a>
              <Link
                href="/produtos"
                className={cn(buttonVariants({ variant: "onDark", size: "lg" }))}
              >
                Explorar produtos
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
