import Image from "next/image";
import { Instagram } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { Reveal } from "@/components/motion/reveal";

// Galeria placeholder — troque pelas fotos reais do seu Instagram.
const photos = Array.from({ length: 6 }).map(
  (_, i) =>
    `https://placehold.co/600x600/${
      ["EDE3D7", "3A2419", "C9A86A", "FAF6F0", "2A1A12", "B08D57"][i]
    }/${
      ["3A2419", "FAF6F0", "3A2419", "3A2419", "FAF6F0", "FAF6F0"][i]
    }?text=Foto+${i + 1}`
);

/** Galeria estilo Instagram — reforça o apelo visual. */
export function InstagramGallery() {
  return (
    <section className="bg-sand/40">
      <div className="container py-20 lg:py-28">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <p className="eyebrow mb-3">@{siteConfig.name.toLowerCase().replace(/\s/g, "")}</p>
            <h2 className="font-serif text-3xl text-chocolate sm:text-4xl">
              Acompanhe nosso dia a dia
            </h2>
            <p className="mt-4 text-base text-chocolate/60">
              Bastidores, novidades e muita inspiração doce no nosso Instagram.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {photos.map((src, i) => (
            <Reveal key={i} delay={(i % 6) * 0.05}>
              <a
                href={siteConfig.social.instagram || "#"}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative block aspect-square overflow-hidden rounded"
                aria-label="Ver no Instagram"
              >
                <Image
                  src={src}
                  alt={`Publicação ${i + 1} no Instagram`}
                  fill
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 16vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <span className="absolute inset-0 flex items-center justify-center bg-chocolate-dark/0 text-cream opacity-0 transition-all duration-300 group-hover:bg-chocolate-dark/40 group-hover:opacity-100">
                  <Instagram className="size-6" />
                </span>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
