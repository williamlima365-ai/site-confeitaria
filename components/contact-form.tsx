"use client";

import { useState, type FormEvent } from "react";
import { Send } from "lucide-react";
import { cn } from "@/lib/utils";
import { whatsappLink } from "@/lib/whatsapp";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { buttonVariants } from "@/components/ui/button";

interface FormState {
  nome: string;
  email: string;
  telefone: string;
  mensagem: string;
}

type Errors = Partial<Record<keyof FormState, string>>;

const initial: FormState = { nome: "", email: "", telefone: "", mensagem: "" };

/**
 * Formulário de contato/encomenda.
 * Sem backend nesta versão: ao validar, abre o WhatsApp com a mensagem
 * montada a partir dos campos. Trocar por envio real (API/e-mail) no futuro.
 */
export function ContactForm() {
  const [form, setForm] = useState<FormState>(initial);
  const [errors, setErrors] = useState<Errors>({});

  function validate(values: FormState): Errors {
    const next: Errors = {};
    if (!values.nome.trim()) next.nome = "Informe seu nome.";
    if (!values.email.trim()) {
      next.email = "Informe seu e-mail.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
      next.email = "E-mail inválido.";
    }
    if (!values.mensagem.trim()) next.mensagem = "Escreva sua mensagem.";
    return next;
  }

  function update(field: keyof FormState, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }));
    // Limpa o erro do campo ao começar a corrigir.
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const found = validate(form);
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    // Monta a mensagem e abre o WhatsApp.
    const message = [
      `Olá! Meu nome é ${form.nome}.`,
      form.telefone && `Telefone: ${form.telefone}.`,
      `\n${form.mensagem}`,
    ]
      .filter(Boolean)
      .join(" ");

    window.open(whatsappLink(message), "_blank", "noopener,noreferrer");
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <div>
        <label htmlFor="nome" className="mb-1.5 block text-sm text-chocolate">
          Nome <span className="text-gold">*</span>
        </label>
        <Input
          id="nome"
          value={form.nome}
          onChange={(e) => update("nome", e.target.value)}
          placeholder="Seu nome completo"
          aria-invalid={!!errors.nome}
        />
        {errors.nome && <p className="mt-1 text-xs text-red-700">{errors.nome}</p>}
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="email" className="mb-1.5 block text-sm text-chocolate">
            E-mail <span className="text-gold">*</span>
          </label>
          <Input
            id="email"
            type="email"
            value={form.email}
            onChange={(e) => update("email", e.target.value)}
            placeholder="voce@email.com"
            aria-invalid={!!errors.email}
          />
          {errors.email && (
            <p className="mt-1 text-xs text-red-700">{errors.email}</p>
          )}
        </div>
        <div>
          <label htmlFor="telefone" className="mb-1.5 block text-sm text-chocolate">
            Telefone
          </label>
          <Input
            id="telefone"
            type="tel"
            value={form.telefone}
            onChange={(e) => update("telefone", e.target.value)}
            placeholder="(11) 99999-9999"
          />
        </div>
      </div>

      <div>
        <label htmlFor="mensagem" className="mb-1.5 block text-sm text-chocolate">
          Mensagem <span className="text-gold">*</span>
        </label>
        <Textarea
          id="mensagem"
          value={form.mensagem}
          onChange={(e) => update("mensagem", e.target.value)}
          placeholder="Conte o que você gostaria de encomendar, para qual data e quantas pessoas."
          aria-invalid={!!errors.mensagem}
        />
        {errors.mensagem && (
          <p className="mt-1 text-xs text-red-700">{errors.mensagem}</p>
        )}
      </div>

      <button type="submit" className={cn(buttonVariants({ size: "lg" }))}>
        <Send className="size-4" />
        Enviar pelo WhatsApp
      </button>
    </form>
  );
}
