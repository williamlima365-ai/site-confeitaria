import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { categories } from "@/data/products";
import { SectionHeading } from "@/components/section-heading";
import { Reveal } from "@/components/motion/reveal";

/** Coleções em destaque — grid de 3 categorias com foto e link. */
export function Collections() {
  return (
    <section className="bg-cream">
      <div className="container py-20 lg:py-28">
        <SectionHeading
          eyebrow="Coleções"
          title="Feitas para cada ocasião"
          description="Do dia a dia às grandes celebrações, encontre a criação certa para o seu momento."
        />

        <div className="mt-10 grid grid-cols-3 gap-2.5 sm:mt-14 sm:gap-6">
          {categories.map((category, i) => (
            <Reveal key={category.slug} delay={i * 0.1}>
              <Link
                href={`/produtos?categoria=${category.slug}`}
                className="group relative block aspect-[3/4] overflow-hidden rounded-lg"
              >
                <Image
                  src={category.image}
                  alt={category.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-chocolate-dark/85 via-chocolate-dark/20 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-2.5 sm:p-6">
                  <h3 className="text-center font-serif text-sm leading-tight text-cream sm:text-left sm:text-2xl">
                    {category.name}
                  </h3>
                  <p className="mt-1 hidden text-sm leading-relaxed text-cream/70 sm:block">
                    {category.description}
                  </p>
                  <span className="mt-3 hidden items-center gap-1.5 text-sm font-medium text-gold-light transition-colors group-hover:text-gold sm:inline-flex">
                    Ver coleção
                    <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
