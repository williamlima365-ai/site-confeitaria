import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

/**
 * Botão base (estilo shadcn/ui), adaptado ao design system da marca.
 * Cantos levemente arredondados, hover suave, foco acessível.
 */
const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded text-sm font-sans font-medium transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-cream disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        // Fundo chocolate — CTA principal
        primary: "bg-chocolate text-cream hover:bg-chocolate-dark",
        // Contorno dourado fino — CTA premium sobre fundo claro
        gold: "border border-gold text-chocolate hover:bg-gold hover:text-cream",
        // Dourado sólido — destaque pontual
        goldSolid: "bg-gold text-cream hover:bg-gold-light",
        // Contorno discreto
        outline:
          "border border-border bg-transparent text-chocolate hover:border-gold hover:text-gold",
        // Apenas texto
        ghost: "text-chocolate hover:text-gold",
        // Para uso sobre fundos escuros (rodapé/seções de contraste)
        onDark: "border border-gold-light/50 text-cream hover:bg-gold hover:border-gold",
      },
      size: {
        sm: "h-9 px-4",
        md: "h-11 px-6",
        lg: "h-12 px-8 text-base",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  /** Renderiza como <a> quando passado um href via asChild não é usado aqui;
   *  para links use o componente <a> com className={buttonVariants(...)}. */
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(buttonVariants({ variant, size }), className)}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
