import { siteConfig } from "@/config/site";
import type { Service } from "@/config/site";

/**
 * Gera um link wa.me com mensagem pré-preenchida.
 * Sempre use `encodeURIComponent` para não quebrar a URL.
 */
export function buildWhatsAppUrl(message?: string): string {
  const phone = siteConfig.whatsapp.number.replace(/\D/g, "");
  const text = message ?? siteConfig.whatsapp.message;

  return `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
}

export function buildServiceWhatsAppUrl(service: Service): string {
  return buildWhatsAppUrl(
    `Olá! Vim pelo site da Badaro Barber e quero agendar ${service.name.toLowerCase()} (${service.durationMinutes} min).`,
  );
}
