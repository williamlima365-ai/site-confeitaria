"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

interface RevealProps {
  children: ReactNode;
  /** Atraso em segundos (para escalonar itens em sequência). */
  delay?: number;
  /** Direção da entrada. Padrão: sobe levemente (fade + slide). */
  direction?: "up" | "down" | "none";
  className?: string;
}

/**
 * Anima o conteúdo com um fade/slide sutil ao entrar na viewport.
 * Movimento discreto, no espírito da Lindt — nada exagerado.
 * Respeita prefers-reduced-motion via CSS global.
 */
export function Reveal({
  children,
  delay = 0,
  direction = "up",
  className,
}: RevealProps) {
  const offset = direction === "none" ? 0 : direction === "down" ? -20 : 20;

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: offset }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
