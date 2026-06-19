import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";
import { Reveal } from "@/components/motion/reveal";

/**
 * Bloco "Nossa história" — storytelling no espírito Lindt:
 * foto + texto curto sobre tradição, cuidado e maestria artesanal.
 */
export function Story() {
  return (
    <section className="bg-cream">
      <div className="container py-20 lg:py-28">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          {/* Foto */}
          <Reveal direction="none">
            <div className="relative aspect-[4/3] overflow-hidden rounded-lg">
              <Image
                src="/images/secoes/nossa-historia-cozinha.jpg"
                alt="Confeiteira decorando um bolo na cozinha da Renata Bolos"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </Reveal>

          {/* Texto */}
          <Reveal delay={0.15}>
            <div className="max-w-lg">
              <p className="eyebrow mb-3">Nossa história</p>
              <h2 className="font-serif text-3xl leading-tight text-chocolate sm:text-4xl">
                Tradição, cuidado e maestria em cada detalhe
              </h2>
              <div className="mt-6 space-y-4 text-base leading-relaxed text-chocolate/70">
                <p>
                  A Doce Atelier nasceu do desejo de transformar ingredientes
                  simples em pequenas obras de afeto. Cada receita carrega o
                  tempo certo, o toque das mãos e a busca silenciosa pela
                  perfeição.
                </p>
                <p>
                  Acreditamos que um doce é mais do que sabor — é memória,
                  celebração e presença. Por isso, fazemos tudo artesanalmente,
                  em pequenas quantidades, para que nada perca o frescor nem a
                  alma.
                </p>
              </div>
              <Link
                href="/sobre"
                className={cn(buttonVariants({ variant: "gold" }), "mt-8")}
              >
                Conheça nossa história
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
