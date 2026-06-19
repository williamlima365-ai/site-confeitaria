import { siteConfig } from "@/lib/site-config";

/**
 * Monta um link de WhatsApp com mensagem pré-preenchida.
 * Usa o número definido em lib/site-config.ts.
 *
 * @param message Texto que já aparece digitado para o cliente enviar.
 * @returns URL no formato https://wa.me/55...?text=...
 */
export function whatsappLink(message: string): string {
  const text = encodeURIComponent(message);
  return `https://wa.me/${siteConfig.whatsapp}?text=${text}`;
}

/** Mensagem padrão de interesse em um produto específico. */
export function productMessage(productName: string): string {
  return `Olá! Tenho interesse no produto "${productName}". Poderia me passar mais informações?`;
}

/** Mensagem genérica para o botão "Encomendar" do header/CTAs. */
export const ORDER_MESSAGE =
  "Olá! Gostaria de fazer uma encomenda na Doce Atelier. Pode me ajudar?";

/** Mensagem para o bloco de encomendas personalizadas (festas/eventos). */
export const CUSTOM_ORDER_MESSAGE =
  "Olá! Gostaria de um orçamento para uma encomenda personalizada (festa/evento). Pode me ajudar?";
