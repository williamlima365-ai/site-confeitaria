import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { siteConfig } from "@/lib/site-config";
import { buttonVariants } from "@/components/ui/button";
import { Reveal } from "@/components/motion/reveal";

/**
 * HERO — usa o banner da marca (gerado no Magnific) como visual principal.
 * O banner é exibido na proporção natural (2:1), SEM corte, em qualquer tela.
 * Os CTAs ficam logo abaixo, centralizados sobre o fundo creme.
 *
 * >>> Para trocar o banner, substitua o arquivo em:
 *     public/images/banner/renata-bolos-banner-1.png
 *     (a opção alternativa está salva como ...-banner-2.png) <<<
 */
export function Hero() {
  return (
    <section className="bg-cream pt-4 sm:pt-6">
      <div className="container">
        {/* MOBILE: banner vertical 4:5, próprio para celular (não aparece no desktop).
            Troque por renata-bolos-mobile-alt.jpg se preferir a outra opção. */}
        <div className="relative aspect-[4/5] w-full overflow-hidden rounded-lg sm:hidden">
          <Image
            src="/images/banner/renata-bolos-mobile.jpg"
            alt={`${siteConfig.name} — bolos de brigadeiro e salgados artesanais`}
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        </div>

        {/* DESKTOP: banner 2:1 (inalterado) — oculto no mobile */}
        <div className="relative hidden aspect-[2/1] w-full overflow-hidden rounded-lg sm:block">
          <Image
            src="/images/banner/renata-bolos-banner-1.png"
            alt={`${siteConfig.name} — bolos de brigadeiro e salgados artesanais`}
            fill
            priority
            sizes="(max-width: 1280px) 100vw, 1280px"
            className="object-cover"
          />
        </div>
      </div>

      {/* H1 acessível (o título visual já está no banner) */}
      <h1 className="sr-only">
        {siteConfig.name} — bolos de brigadeiro e salgados artesanais
      </h1>

      {/* CTAs abaixo do banner */}
      <Reveal delay={0.1}>
        <div className="container flex flex-wrap justify-center gap-3 py-6 sm:py-8">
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
            className={cn(buttonVariants({ variant: "gold", size: "lg" }))}
          >
            Encomendar
          </a>
        </div>
      </Reveal>
    </section>
  );
}
