import { ArrowUpRight, MapPin } from "lucide-react";
import { siteConfig } from "@/config/site";
import { InstagramIcon } from "@/components/ui/InstagramIcon";
import { Logo } from "@/components/ui/Logo";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";

const socialIcon = {
  instagram: InstagramIcon,
  whatsapp: WhatsAppIcon,
  maps: MapPin,
} as const;

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-ink">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand/60 to-transparent"
      />

      <div className="container-page relative py-14 sm:py-16">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <a
              href="#inicio"
              aria-label="Badaro Barber — voltar ao início"
              className="inline-block rounded-sm focus-visible:outline-offset-4"
            >
              <Logo markClassName="size-12" />
            </a>
            <p className="mt-6 max-w-sm text-pretty text-sm leading-relaxed text-white/50">
              Corte de precisão, barba na régua e uma experiência que começa no
              atendimento. Sem fórmula pronta, sem meio-termo.
            </p>

            <div className="mt-7 flex items-center gap-3">
              {siteConfig.socials.map((social) => {
                const Icon = socialIcon[social.icon];
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${social.label} (abre em nova aba)`}
                    className="grid size-10 place-items-center rounded-full border border-white/15 text-white/70 transition-all duration-300 hover:-translate-y-0.5 hover:border-brand hover:bg-brand hover:text-ink"
                  >
                    <Icon aria-hidden="true" className="size-4" />
                  </a>
                );
              })}
            </div>
          </div>

          <nav aria-label="Navegação do rodapé" className="lg:col-span-2">
            <h2 className="text-[0.62rem] font-extrabold uppercase tracking-[0.3em] text-brand">
              Navegar
            </h2>
            <ul className="mt-5 space-y-3">
              {siteConfig.nav.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-sm text-white/55 transition-colors hover:text-white"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-2">
            <h2 className="text-[0.62rem] font-extrabold uppercase tracking-[0.3em] text-brand">
              Contato
            </h2>
            <ul className="mt-5 space-y-3 text-sm text-white/55">
              <li>
                <a
                  href={siteConfig.whatsapp.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 transition-colors hover:text-white"
                >
                  WhatsApp
                  <ArrowUpRight aria-hidden="true" className="size-3.5" />
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.instagram.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 transition-colors hover:text-white"
                >
                  Instagram
                  <ArrowUpRight aria-hidden="true" className="size-3.5" />
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.address.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 transition-colors hover:text-white"
                >
                  Como chegar
                  <ArrowUpRight aria-hidden="true" className="size-3.5" />
                </a>
              </li>
            </ul>
          </div>

          <address className="not-italic lg:col-span-3">
            <h2 className="text-[0.62rem] font-extrabold uppercase tracking-[0.3em] text-brand">
              Endereço
            </h2>
            <div className="mt-5 space-y-1 text-sm leading-relaxed text-white/55">
              {siteConfig.address.lines.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>
            <p className="mt-3 text-xs leading-relaxed text-white/45">
              {siteConfig.address.label}. Consulte o mapa na seção de
              localização.
            </p>
          </address>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-white/10 pt-6 text-[0.68rem] text-white/45 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {siteConfig.name}. Todos os direitos reservados.
          </p>

        </div>
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none select-none overflow-hidden border-t border-white/5"
      >
        <p className="container-page -mb-[0.18em] pt-6 font-display text-[clamp(4rem,15vw,13rem)] uppercase leading-none tracking-tight text-white/[0.035]">
          Badaro Barber
        </p>
      </div>
    </footer>
  );
}
