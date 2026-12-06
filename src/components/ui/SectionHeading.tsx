import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Reveal } from "@/components/ui/Reveal";

interface SectionHeadingProps {
  readonly eyebrow: string;
  readonly title: ReactNode;
  readonly description?: ReactNode;
  readonly align?: "left" | "center";
  readonly tone?: "light" | "dark";
  readonly className?: string;
  readonly descriptionClassName?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  tone = "light",
  className,
  descriptionClassName,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "max-w-3xl",
        align === "center" && "mx-auto text-center",
        className,
      )}
    >
      <Reveal>
        <p
          className={cn(
            "mb-5 flex items-center gap-3 text-[0.68rem] font-extrabold uppercase tracking-[0.32em]",
            align === "center" && "justify-center",
            tone === "dark" ? "text-ink/70" : "text-brand",
          )}
        >
          <span
            aria-hidden="true"
            className={cn(
              "h-px w-8",
              tone === "dark" ? "bg-ink/30" : "bg-brand/60",
            )}
          />
          {eyebrow}
        </p>
      </Reveal>

      <Reveal delay={0.07}>
        <h2
          className={cn(
            "font-display text-[clamp(2.6rem,7vw,5.5rem)] uppercase leading-[0.88] tracking-[0.005em]",
            tone === "dark" ? "text-ink" : "text-white",
          )}
        >
          {title}
        </h2>
      </Reveal>

      {description ? (
        <Reveal delay={0.14}>
          <div
            className={cn(
              "mt-6 max-w-2xl text-pretty text-base leading-relaxed sm:text-lg",
              align === "center" && "mx-auto",
              tone === "dark" ? "text-ink/80" : "text-white/60",
              descriptionClassName,
            )}
          >
            {description}
          </div>
        </Reveal>
      ) : null}
    </div>
  );
}
