import { cn } from "@/lib/utils";

interface LogoProps {
  readonly className?: string;
  readonly markClassName?: string;
  readonly showWordmark?: boolean;
}

/**
 * Marca da Badaro Barber: monograma "B" recortado sobre bloco amarelo.
 * É puramente decorativa — o link que a envolve deve ter seu próprio rótulo.
 */
export function Logo({
  className,
  markClassName,
  showWordmark = true,
}: LogoProps) {
  return (
    <span className={cn("inline-flex items-center gap-3", className)}>
      <span
        aria-hidden="true"
        className={cn(
          "relative grid size-10 shrink-0 place-items-center overflow-hidden rounded-sm bg-brand",
          markClassName,
        )}
      >
        <svg
          viewBox="0 0 40 40"
          className="size-full"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M11 31V9h9.3c4.7 0 7.6 2.3 7.6 5.8 0 2.4-1.2 4.2-3.3 5 2.9.7 4.8 2.9 4.8 5.7 0 3.8-3 6-7.9 6H11Zm5-13.1h3.9c1.8 0 2.9-.9 2.9-2.4 0-1.5-1.1-2.3-2.9-2.3H16v4.7Zm0 9.1h4.4c1.9 0 3.1-.9 3.1-2.5s-1.2-2.5-3.1-2.5H16v5Z"
            fill="#080808"
          />
          <path d="M30 9h3.5L32 13.5 30 9Z" fill="#080808" opacity=".55" />
        </svg>
      </span>

      {showWordmark ? (
        <span className="flex flex-col leading-none">
          <span className="font-display text-[1.35rem] tracking-[0.06em] text-white">
            BADARO
          </span>
          <span className="mt-0.5 text-[0.55rem] font-extrabold tracking-[0.48em] text-brand">
            BARBER
          </span>
        </span>
      ) : null}
    </span>
  );
}
