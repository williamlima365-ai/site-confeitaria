import type { Metadata } from "next";
import { Phone, Mail, MapPin, Clock, MessageCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import { siteConfig } from "@/lib/site-config";
import { whatsappLink, ORDER_MESSAGE } from "@/lib/whatsapp";
import { ContactForm } from "@/components/contact-form";
import { buttonVariants } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Contato & Encomendas",
  description:
    "Fale com a Doce Atelier para encomendas e orçamentos. Atendimento próximo pelo WhatsApp.",
};

export default function ContatoPage() {
  const info = [
    { icon: Phone, label: "Telefone", value: siteConfig.phoneDisplay },
    { icon: Mail, label: "E-mail", value: siteConfig.email },
    { icon: MapPin, label: "Atendimento", value: siteConfig.serviceArea },
    { icon: Clock, label: "Horário", value: siteConfig.hours },
  ];

  return (
    <div className="container py-16 lg:py-24">
      <div className="mx-auto max-w-2xl text-center">
        <p className="eyebrow mb-3">Contato & Encomendas</p>
        <h1 className="font-serif text-4xl leading-tight text-chocolate sm:text-5xl">
          Vamos conversar
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-chocolate/70">
          Conte o que você imagina e montamos sua encomenda com todo o cuidado.
          Respondemos rapidinho pelo WhatsApp.
        </p>
      </div>

      <div className="mx-auto mt-16 grid max-w-5xl gap-12 lg:grid-cols-5 lg:gap-16">
        {/* Formulário */}
        <div className="lg:col-span-3">
          <h2 className="font-serif text-2xl text-chocolate">
            Envie sua mensagem
          </h2>
          <p className="mb-8 mt-1 text-sm text-chocolate/60">
            Preencha os campos abaixo — os marcados com{" "}
            <span className="text-gold">*</span> são obrigatórios.
          </p>
          <ContactForm />
        </div>

        {/* Informações de contato */}
        <aside className="lg:col-span-2">
          <div className="rounded-lg border border-border bg-sand/30 p-8">
            <h2 className="font-serif text-2xl text-chocolate">
              Outras formas de falar
            </h2>
            <ul className="mt-6 space-y-5">
              {info.map((item) => (
                <li key={item.label} className="flex items-start gap-3">
                  <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-full border border-gold/40 text-gold">
                    <item.icon className="size-4" strokeWidth={1.5} />
                  </span>
                  <div>
                    <p className="text-xs uppercase tracking-wide text-chocolate/50">
                      {item.label}
                    </p>
                    <p className="text-sm text-chocolate/90">{item.value}</p>
                  </div>
                </li>
              ))}
            </ul>

            <div className="my-6 hairline" />

            <a
              href={whatsappLink(ORDER_MESSAGE)}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(buttonVariants({ size: "md" }), "w-full")}
            >
              <MessageCircle className="size-4" />
              Chamar no WhatsApp
            </a>
          </div>
        </aside>
      </div>
    </div>
  );
}
