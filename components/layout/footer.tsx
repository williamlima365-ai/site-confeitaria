import Link from "next/link";
import { Instagram, Facebook, Mail, Phone, MapPin } from "lucide-react";
import { siteConfig } from "@/lib/site-config";

/** Rodapé escuro de contraste, com contato, navegação e redes sociais. */
export function Footer() {
  return (
    <footer className="bg-chocolate-dark text-cream">
      <div className="container py-16">
        <div className="grid gap-12 md:grid-cols-4">
          {/* Marca + tagline */}
          <div className="md:col-span-2">
            <p className="font-serif text-2xl">{siteConfig.name}</p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-cream/60">
              {siteConfig.description}
            </p>
            <div className="mt-6 flex gap-3">
              {siteConfig.social.instagram && (
                <a
                  href={siteConfig.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="inline-flex size-10 items-center justify-center rounded-full border border-cream/20 text-cream/80 transition-colors hover:border-gold hover:text-gold"
                >
                  <Instagram className="size-4" />
                </a>
              )}
              {siteConfig.social.facebook && (
                <a
                  href={siteConfig.social.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className="inline-flex size-10 items-center justify-center rounded-full border border-cream/20 text-cream/80 transition-colors hover:border-gold hover:text-gold"
                >
                  <Facebook className="size-4" />
                </a>
              )}
            </div>
          </div>

          {/* Navegação */}
          <div>
            <p className="eyebrow mb-4 text-gold-light">Navegação</p>
            <ul className="space-y-3 text-sm text-cream/70">
              <li><Link href="/" className="transition-colors hover:text-gold">Início</Link></li>
              <li><Link href="/produtos" className="transition-colors hover:text-gold">Produtos</Link></li>
              <li><Link href="/sobre" className="transition-colors hover:text-gold">Nossa História</Link></li>
              <li><Link href="/contato" className="transition-colors hover:text-gold">Contato</Link></li>
            </ul>
          </div>

          {/* Contato */}
          <div>
            <p className="eyebrow mb-4 text-gold-light">Contato</p>
            <ul className="space-y-3 text-sm text-cream/70">
              <li className="flex items-start gap-2">
                <Phone className="mt-0.5 size-4 shrink-0 text-gold-light" />
                <span>{siteConfig.phoneDisplay}</span>
              </li>
              <li className="flex items-start gap-2">
                <Mail className="mt-0.5 size-4 shrink-0 text-gold-light" />
                <span>{siteConfig.email}</span>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 size-4 shrink-0 text-gold-light" />
                <span>{siteConfig.address}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 h-px w-full bg-cream/10" />

        <div className="mt-6 flex flex-col items-center justify-between gap-2 text-xs text-cream/40 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {siteConfig.name}. Todos os direitos reservados.
          </p>
          <p>{siteConfig.hours}</p>
        </div>
      </div>
    </footer>
  );
}
