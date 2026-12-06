import type { LucideIcon } from "lucide-react";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

type ButtonVariant = "brand" | "outline" | "ghost" | "dark";
type ButtonSize = "sm" | "md" | "lg";

interface ButtonLinkProps {
  readonly href: string;
  readonly children: React.ReactNode;
  readonly variant?: ButtonVariant;
  readonly size?: ButtonSize;
  readonly className?: string;
  readonly icon?: LucideIcon;
  readonly iconPosition?: "left" | "right";
  readonly external?: boolean;
  readonly ariaLabel?: string;
  readonly showArrow?: boolean;
}

const variantStyles: Record<ButtonVariant, string> = {
  brand:
    "bg-brand text-ink hover:bg-white hover:shadow-[0_14px_40px_-12px_rgba(255,212,0,0.55)]",
  outline:
    "border border-white/20 bg-transparent text-white hover:border-brand hover:text-brand",
  ghost:
    "bg-white/5 text-white hover:bg-white/10 hover:text-brand",
  dark: "bg-ink text-white hover:bg-graphite",
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: "h-10 gap-2 px-4 text-xs",
  md: "h-12 gap-2.5 px-6 text-sm",
  lg: "h-14 gap-3 px-7 text-sm sm:px-8",
};

export function ButtonLink({
  href,
  children,
  variant = "brand",
  size = "md",
  className,
  icon: Icon,
  iconPosition = "left",
  external,
  ariaLabel,
  showArrow = true,
}: ButtonLinkProps) {
  const isExternal = external ?? /^https?:\/\//.test(href);
  const externalProps = isExternal
    ? { target: "_blank" as const, rel: "noopener noreferrer" }
    : {};

  return (
    <a
      href={href}
      aria-label={ariaLabel}
      className={cn(
        "group inline-flex items-center justify-center rounded-full font-bold uppercase tracking-[0.14em] transition-all duration-300 focus-visible:outline-offset-4",
        variantStyles[variant],
        sizeStyles[size],
        className,
      )}
      {...externalProps}
    >
      {Icon && iconPosition === "left" ? (
        <Icon aria-hidden="true" className="size-4 shrink-0" />
      ) : null}

      <span>{children}</span>

      {showArrow ? (
        <ArrowUpRight
          aria-hidden="true"
          className="size-4 shrink-0 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
        />
      ) : Icon && iconPosition === "right" ? (
        <Icon aria-hidden="true" className="size-4 shrink-0" />
      ) : null}
    </a>
  );
}
