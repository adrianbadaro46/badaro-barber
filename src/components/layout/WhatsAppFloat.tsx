import { siteConfig } from "@/config/site";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";

export function WhatsAppFloat() {
  return (
    <a
      href={siteConfig.whatsapp.url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Agendar horário pelo WhatsApp (abre em nova aba)"
      className="floating-whatsapp group fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] right-5 z-40 grid size-14 place-items-center rounded-full bg-brand text-ink shadow-[0_16px_40px_-10px_rgba(255,212,0,0.55)] transition-transform duration-300 hover:-translate-y-1 hover:bg-white focus-visible:outline-offset-4 sm:bottom-7 sm:right-7"
    >
      <span
        aria-hidden="true"
        className="absolute inset-0 rounded-full bg-brand/40 motion-safe:animate-pulse-ring"
      />
      <WhatsAppIcon className="relative size-6" />
    </a>
  );
}
