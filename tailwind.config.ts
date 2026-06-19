import type { Config } from "tailwindcss";

/**
 * DESIGN SYSTEM — Doce Atelier
 * ----------------------------------------------------------------------------
 * Paleta inspirada na Lindt: marfim, chocolate escuro e dourado pontual.
 * As cores ficam como CSS variables em app/globals.css e são consumidas aqui.
 * Para ajustar a identidade, edite os valores em globals.css (:root).
 */
const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./data/**/*.{ts,tsx}",
  ],
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: "1.5rem",
        lg: "2rem",
      },
      screens: {
        "2xl": "1280px", // largura máxima generosa, com bastante respiro
      },
    },
    extend: {
      colors: {
        // Tokens semânticos -> apontam para as CSS variables
        cream: "hsl(var(--cream) / <alpha-value>)", // #FAF6F0 fundo principal
        chocolate: "hsl(var(--chocolate) / <alpha-value>)", // #3A2419 texto principal
        "chocolate-dark": "hsl(var(--chocolate-dark) / <alpha-value>)", // #2A1A12 rodapé/contraste
        gold: "hsl(var(--gold) / <alpha-value>)", // #B08D57 acento premium
        "gold-light": "hsl(var(--gold-light) / <alpha-value>)", // #C9A86A dourado claro
        sand: "hsl(var(--sand) / <alpha-value>)", // #EDE3D7 bege de apoio
        // Aliases usados pelos componentes base (estilo shadcn)
        background: "hsl(var(--cream) / <alpha-value>)",
        foreground: "hsl(var(--chocolate) / <alpha-value>)",
        border: "hsl(var(--border) / <alpha-value>)",
      },
      fontFamily: {
        // Títulos serifados elegantes / Corpo sans-serif limpo
        serif: ["var(--font-serif)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      borderRadius: {
        // Cantos levemente arredondados
        sm: "0.25rem",
        DEFAULT: "0.5rem",
        lg: "0.75rem",
      },
      boxShadow: {
        // Sombras muito suaves, quase imperceptíveis
        soft: "0 8px 30px -12px rgba(58, 36, 25, 0.12)",
        card: "0 12px 40px -16px rgba(58, 36, 25, 0.18)",
      },
      letterSpacing: {
        widest: "0.2em",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.6s ease-out both",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};

export default config;
