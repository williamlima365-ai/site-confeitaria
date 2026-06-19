import Link from "next/link";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="container flex min-h-[60vh] flex-col items-center justify-center text-center">
      <p className="eyebrow mb-3">Erro 404</p>
      <h1 className="font-serif text-4xl text-chocolate sm:text-5xl">
        Página não encontrada
      </h1>
      <p className="mt-4 max-w-md text-chocolate/60">
        O endereço que você procura não existe ou foi movido. Que tal voltar
        para o início e descobrir nossas criações?
      </p>
      <Link
        href="/"
        className={cn(buttonVariants({ variant: "gold", size: "lg" }), "mt-8")}
      >
        Voltar ao início
      </Link>
    </div>
  );
}
