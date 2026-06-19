import { Leaf, Hand, Gift, Truck } from "lucide-react";
import { Reveal } from "@/components/motion/reveal";

// Diferenciais — ícone fino + label curto. Edite os textos/ícones aqui.
const features = [
  {
    icon: Leaf,
    title: "Ingredientes selecionados",
    description: "Matéria-prima de origem cuidadosa, escolhida a dedo.",
  },
  {
    icon: Hand,
    title: "Feito à mão",
    description: "Cada peça é preparada artesanalmente, sem pressa.",
  },
  {
    icon: Gift,
    title: "Encomendas personalizadas",
    description: "Criamos sob medida para o seu momento especial.",
  },
  {
    icon: Truck,
    title: "Entrega na região",
    description: "Levamos seus doces com todo o cuidado até você.",
  },
];

/** Tira de diferenciais logo abaixo do Hero. */
export function Features() {
  return (
    <section className="border-b border-border bg-cream">
      <div className="container py-14">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, i) => (
            <Reveal key={feature.title} delay={i * 0.08}>
              <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
                <feature.icon
                  className="size-7 text-gold"
                  strokeWidth={1.25}
                />
                <h3 className="mt-4 font-serif text-lg text-chocolate">
                  {feature.title}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-chocolate/60">
                  {feature.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
