/**
 * ============================================================================
 * CONFIGURAÇÃO CENTRAL DO SITE  ✏️  (edite aqui — não precisa mexer no código)
 * ============================================================================
 * Este é o ÚNICO arquivo que uma pessoa não-técnica precisa abrir para trocar:
 *   - Nome da marca
 *   - Número de WhatsApp (para onde vão os pedidos)
 *   - Redes sociais, e-mail, endereço
 *   - Textos do rodapé
 * ----------------------------------------------------------------------------
 */

export const siteConfig = {
  // NOME DA MARCA — aparece no header, rodapé, títulos e SEO.
  name: "Renata Bolos",

  // Frase curta que descreve a marca (usada em SEO e no rodapé).
  tagline: "Confeitaria artesanal premium",
  description:
    "Bolos e doces finos artesanais, feitos à mão com ingredientes selecionados. Encomendas personalizadas para os seus momentos especiais.",

  // 🌐 URL do site em produção (usada no Open Graph / SEO). Troque ao publicar.
  url: "https://doceatelier.com.br",

  /**
   * 📱 WHATSAPP — para onde vão TODOS os pedidos.
   * Formato: código do país + DDD + número, só dígitos, SEM espaços ou símbolos.
   * Exemplo Brasil: 55 (país) + 11 (DDD) + 999999999  ->  "5511999999999"
   * >>> TROQUE pelo número real da confeitaria. <<<
   */
  whatsapp: "5511999999999",

  // 📧 Contato
  email: "contato@doceatelier.com.br",
  phoneDisplay: "(11) 99999-9999", // como aparece na tela (formatado)

  // 📍 Endereço / região de atendimento (texto livre)
  address: "São Paulo · SP",
  serviceArea: "Entregamos em toda a região metropolitana",

  // 🕐 Horário de funcionamento (texto livre, mostrado no rodapé/contato)
  hours: "Seg a Sáb · 9h às 19h",

  // 🔗 Redes sociais (deixe "" para ocultar o ícone)
  social: {
    instagram: "https://instagram.com/doceatelier",
    facebook: "https://facebook.com/doceatelier",
  },
} as const;

export type SiteConfig = typeof siteConfig;
