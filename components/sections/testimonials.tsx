import { Star } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { Reveal } from "@/components/motion/reveal";

// Depoimentos — edite os textos e nomes aqui.
const testimonials = [
  {
    quote:
      "O bolo de chocolate belga foi o ponto alto da festa. Sabor impecável e um acabamento de dar água na boca. Todos os convidados perguntaram de onde era.",
    author: "Marina Albuquerque",
    role: "Aniversário de 30 anos",
  },
  {
    quote:
      "Encomendei a mesa de doces para o meu casamento e superou todas as expectativas. Cuidado em cada detalhe, do sabor à apresentação.",
    author: "Rafael e Júlia",
    role: "Casamento",
  },
  {
    quote:
      "Os brigadeiros gourmet viraram presença obrigatória nas nossas reuniões de família. Cremosos, na medida certa, simplesmente perfeitos.",
    author: "Cláudia Menezes",
    role: "Cliente desde 2021",
  },
];

/** Prova social — depoimentos curtos de clientes. */
export function Testimonials() {
  return (
    <section className="bg-cream">
      <div className="container py-20 lg:py-28">
        <SectionHeading
          eyebrow="Quem prova, recomenda"
          title="O carinho dos nossos clientes"
        />

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
          {testimonials.map((item, i) => (
            <Reveal key={item.author} delay={i * 0.1}>
              <figure className="flex h-full flex-col rounded-lg border border-border bg-cream p-8 shadow-soft">
                <div className="flex gap-0.5 text-gold">
                  {Array.from({ length: 5 }).map((_, s) => (
                    <Star key={s} className="size-4 fill-current" />
                  ))}
                </div>
                <blockquote className="mt-4 flex-1 font-serif text-lg leading-relaxed text-chocolate/80">
                  “{item.quote}”
                </blockquote>
                <figcaption className="mt-6">
                  <p className="font-medium text-chocolate">{item.author}</p>
                  <p className="text-sm text-chocolate/50">{item.role}</p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
