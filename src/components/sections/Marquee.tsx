import { Asterisk } from "lucide-react";

const items = [
  "Corte na régua",
  "Barba desenhada",
  "Atendimento sem pressa",
  "Atitude",
  "Fade de precisão",
  "Seu estilo, sua identidade",
];

export function Marquee() {
  return (
    <section
      aria-label="Especialidades da Badaro Barber"
      className="relative z-20 overflow-hidden bg-ink py-6"
    >
      <div className="relative -rotate-[1.2deg] border-y-2 border-ink bg-brand py-3.5 text-ink shadow-[0_20px_60px_-20px_rgba(255,212,0,0.35)] sm:py-4">
        <div className="flex w-max motion-safe:animate-marquee">
          {[0, 1].map((copy) => (
            <div
              key={copy}
              aria-hidden={copy === 1}
              className="flex shrink-0 items-center"
            >
              {items.map((item) => (
                <span key={item} className="flex items-center">
                  <span className="px-5 font-display text-xl uppercase tracking-[0.04em] sm:px-7 sm:text-2xl">
                    {item}
                  </span>
                  <Asterisk
                    aria-hidden="true"
                    className="size-4 shrink-0 text-ink/60 sm:size-5"
                    strokeWidth={2.4}
                  />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
