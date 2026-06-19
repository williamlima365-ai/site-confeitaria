import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { siteConfig } from "@/lib/site-config";
import { buttonVariants } from "@/components/ui/button";
import { Reveal } from "@/components/motion/reveal";

/**
 * HERO — usa o banner da marca (gerado no Magnific) como visual principal.
 * O banner já traz o nome "Renata Bolos" e os produtos; aqui sobrepomos só os CTAs.
 *
 * >>> Para trocar o banner, substitua o arquivo em:
 *     public/images/banner/renata-bolos-banner-1.png
 *     (a opção alternativa está salva como ...-banner-2.png) <<<
 */
export function Hero() {
  return (
    <section className="relative flex min-h-[78vh] items-end overflow-hidden bg-cream sm:min-h-[80vh]">
      {/* Banner da marca. object-left mantém o nome visível no recorte mobile. */}
      <Image
        src="/images/banner/renata-bolos-banner-1.png"
        alt={`${siteConfig.name} — bolos de brigadeiro e salgados artesanais`}
        fill
        priority
        sizes="100vw"
        className="object-cover object-left"
      />
      {/* Gradiente suave na base para dar contraste aos botões */}
      <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-chocolate-dark/70 to-transparent" />

      <div className="container relative pb-12 sm:pb-16">
        {/* H1 acessível (o título visual já está no banner) */}
        <h1 className="sr-only">
          {siteConfig.name} — bolos de brigadeiro e salgados artesanais
        </h1>
        <Reveal delay={0.1}>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/produtos"
              className={cn(buttonVariants({ variant: "goldSolid", size: "lg" }))}
            >
              Ver coleção
            </Link>
            <a
              href={`https://wa.me/${siteConfig.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(buttonVariants({ variant: "onDark", size: "lg" }))}
            >
              Encomendar
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
