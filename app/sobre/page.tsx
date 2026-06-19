import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Sparkles, Heart, Award } from "lucide-react";
import { cn } from "@/lib/utils";
import { siteConfig } from "@/lib/site-config";
import { buttonVariants } from "@/components/ui/button";
import { whatsappLink, ORDER_MESSAGE } from "@/lib/whatsapp";
import { SectionHeading } from "@/components/section-heading";
import { Reveal } from "@/components/motion/reveal";

export const metadata: Metadata = {
  title: "Nossa História",
  description:
    "Conheça a história da Doce Atelier: tradição, cuidado artesanal e a paixão por transformar ingredientes em momentos especiais.",
};

const values = [
  {
    icon: Heart,
    title: "Feito com afeto",
    description:
      "Cada receita carrega cuidado e intenção. Acreditamos que se sente o carinho no sabor.",
  },
  {
    icon: Sparkles,
    title: "Artesanal de verdade",
    description:
      "Produção em pequenas quantidades, sem atalhos industriais, para preservar frescor e alma.",
  },
  {
    icon: Award,
    title: "Padrão premium",
    description:
      "Ingredientes selecionados e acabamento impecável em todas as criações.",
  },
];

export default function SobrePage() {
  return (
    <div>
      {/* Cabeçalho */}
      <section className="bg-cream">
        <div className="container py-16 lg:py-24">
          <Reveal>
            <div className="mx-auto max-w-2xl text-center">
              <p className="eyebrow mb-3">Nossa história</p>
              <h1 className="font-serif text-4xl leading-tight text-chocolate sm:text-5xl">
                Doçura que nasce do cuidado
              </h1>
              <p className="mt-5 text-lg leading-relaxed text-chocolate/70">
                Mais do que uma confeitaria, somos um atelier de pequenos
                momentos de felicidade — feitos à mão, com tempo e dedicação.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Bloco história com foto */}
      <section className="bg-cream">
        <div className="container pb-20 lg:pb-28">
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
            <Reveal direction="none">
              <div className="relative aspect-[4/5] overflow-hidden rounded-lg">
                <Image
                  src="https://placehold.co/900x1125/EDE3D7/3A2419?text=Nossa+Confeiteira"
                  alt="Confeiteira da Doce Atelier"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </Reveal>
            <Reveal delay={0.15}>
              <div className="max-w-lg space-y-5 text-base leading-relaxed text-chocolate/75">
                <p>
                  Tudo começou em uma cozinha pequena, com a vontade de fazer
                  doces que tivessem história. O que era um hobby virou ofício,
                  e o ofício virou paixão.
                </p>
                <p>
                  Ao longo dos anos, refinamos cada receita, testamos cada
                  ingrediente e aprendemos que a verdadeira confeitaria não tem
                  pressa. É feita de mãos atentas, tempo respeitado e um padrão
                  que não abre mão da excelência.
                </p>
                <p>
                  Hoje, a {siteConfig.name} leva para a sua mesa o mesmo cuidado
                  de sempre: doces artesanais, premium e cheios de alma — para
                  celebrar a vida em cada detalhe.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Valores */}
      <section className="border-y border-border bg-sand/40">
        <div className="container py-20 lg:py-28">
          <SectionHeading
            eyebrow="No que acreditamos"
            title="Os pilares do nosso atelier"
          />
          <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-3">
            {values.map((value, i) => (
              <Reveal key={value.title} delay={i * 0.1}>
                <div className="text-center">
                  <div className="mx-auto inline-flex size-14 items-center justify-center rounded-full border border-gold/40">
                    <value.icon className="size-6 text-gold" strokeWidth={1.25} />
                  </div>
                  <h3 className="mt-5 font-serif text-xl text-chocolate">
                    {value.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-chocolate/60">
                    {value.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-cream">
        <div className="container py-20 text-center lg:py-28">
          <Reveal>
            <h2 className="font-serif text-3xl text-chocolate sm:text-4xl">
              Vamos criar algo doce juntos?
            </h2>
            <p className="mx-auto mt-4 max-w-md text-base text-chocolate/60">
              Conte para a gente o que você imagina. Será um prazer fazer parte
              do seu momento.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <a
                href={whatsappLink(ORDER_MESSAGE)}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(buttonVariants({ variant: "goldSolid", size: "lg" }))}
              >
                Falar no WhatsApp
              </a>
              <Link
                href="/produtos"
                className={cn(buttonVariants({ variant: "gold", size: "lg" }))}
              >
                Ver produtos
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
