"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { siteConfig } from "@/lib/site-config";
import { whatsappLink, ORDER_MESSAGE } from "@/lib/whatsapp";
import { buttonVariants } from "@/components/ui/button";

const navLinks = [
  { href: "/", label: "Início" },
  { href: "/produtos", label: "Produtos" },
  { href: "/sobre", label: "Nossa História" },
  { href: "/contato", label: "Contato" },
];

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  // Header ganha fundo sólido + sombra suave ao rolar a página.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Fecha o menu mobile ao trocar de página.
  useEffect(() => setMenuOpen(false), [pathname]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled || menuOpen
          ? "bg-cream/95 backdrop-blur-sm shadow-soft"
          : "bg-transparent"
      )}
    >
      <div className="container flex h-20 items-center justify-between">
        {/* Logo em texto serifado (substitua por um logotipo quando houver) */}
        <Link
          href="/"
          className="font-serif text-2xl font-medium tracking-tight text-chocolate"
        >
          {siteConfig.name}
        </Link>

        {/* Navegação desktop */}
        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => {
            const active =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "text-sm font-sans transition-colors hover:text-gold",
                  active ? "text-gold" : "text-chocolate/80"
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* CTA desktop + botão de menu mobile */}
        <div className="flex items-center gap-2">
          <a
            href={whatsappLink(ORDER_MESSAGE)}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(buttonVariants({ variant: "gold", size: "sm" }), "hidden sm:inline-flex")}
          >
            Encomendar
          </a>
          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            className="inline-flex h-10 w-10 items-center justify-center rounded text-chocolate md:hidden"
            aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X className="size-6" /> : <Menu className="size-6" />}
          </button>
        </div>
      </div>

      {/* Menu mobile */}
      {menuOpen && (
        <nav className="border-t border-border bg-cream md:hidden">
          <div className="container flex flex-col py-4">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="py-3 text-base text-chocolate/90 transition-colors hover:text-gold"
              >
                {link.label}
              </Link>
            ))}
            <a
              href={whatsappLink(ORDER_MESSAGE)}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(buttonVariants({ variant: "gold", size: "md" }), "mt-3")}
            >
              Encomendar pelo WhatsApp
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
