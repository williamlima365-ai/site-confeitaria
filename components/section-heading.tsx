import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  /** Sobretítulo dourado em maiúsculas (opcional). */
  eyebrow?: string;
  title: string;
  description?: string;
  /** Alinhamento do bloco. Padrão: centralizado. */
  align?: "center" | "left";
  /** Quando true, usa cores claras (para seções de fundo escuro). */
  onDark?: boolean;
  className?: string;
}

/** Cabeçalho de seção padronizado — mantém a hierarquia tipográfica coerente. */
export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  onDark = false,
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "max-w-2xl",
        align === "center" ? "mx-auto text-center" : "text-left",
        className
      )}
    >
      {eyebrow && <p className="eyebrow mb-3">{eyebrow}</p>}
      <h2
        className={cn(
          "text-3xl sm:text-4xl lg:text-5xl leading-[1.1]",
          onDark ? "text-cream" : "text-chocolate"
        )}
      >
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            "mt-4 text-base sm:text-lg leading-relaxed",
            onDark ? "text-cream/70" : "text-chocolate/70"
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
