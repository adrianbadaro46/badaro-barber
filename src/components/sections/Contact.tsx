import { ArrowUpRight, MapPin } from "lucide-react";
import { siteConfig } from "@/config/site";
import type { SocialIcon } from "@/config/site";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { InstagramIcon } from "@/components/ui/InstagramIcon";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";

const socialIcon = {
  instagram: InstagramIcon,
  whatsapp: WhatsAppIcon,
  maps: MapPin,
} as const satisfies Record<SocialIcon, React.ComponentType<{ className?: string }>>;

export function Contact() {
  return (
    <section
      id="contato"
      aria-labelledby="contato-title"
      className="relative overflow-hidden bg-brand text-ink"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-grid opacity-[0.18] [background-image:linear-gradient(to_right,rgba(8,8,8,0.12)_1px,transparent_1px),linear-gradient(to_bottom,rgba(8,8,8,0.12)_1px,transparent_1px)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 -top-32 size-[28rem] rounded-full border border-ink/10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 -left-24 size-[24rem] rounded-full bg-ink/[0.04]"
      />
      <p
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-8 right-0 select-none whitespace-nowrap font-display text-[clamp(8rem,26vw,22rem)] uppercase leading-none tracking-tighter text-ink/[0.045]"
      >
        Badaro
      </p>

      <div className="container-page relative section-padding">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <SectionHeading
              tone="dark"
              eyebrow="Contato"
              title={
                <span id="contato-title">
                  Pronto para
                  <br />
                  mudar o{" "}
                  <span className="inline-block -rotate-1 bg-ink px-3 pb-1 text-brand">
                    jogo
                  </span>
                  ?
                </span>
              }
              description="O próximo corte é o que muda a forma como você se apresenta. Manda uma mensagem, conta o que você procura e a gente cuida do resto."
              descriptionClassName="max-w-xl"
            />

            <Reveal delay={0.18}>
              <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center">
                <ButtonLink
                  href={siteConfig.whatsapp.url}
                  variant="dark"
                  size="lg"
                  showArrow={false}
                  className="shadow-[0_20px_50px_-20px_rgba(8,8,8,0.55)]"
                >
                  <WhatsAppIcon className="mr-1 size-4 text-brand" />
                  Agende pelo WhatsApp
                </ButtonLink>
                <ButtonLink
                  href={siteConfig.address.mapsUrl}
                  variant="ghost"
                  size="lg"
                  className="border border-ink/20 bg-transparent text-ink hover:bg-ink hover:text-white"
                  showArrow={false}
                  icon={MapPin}
                >
                  Como chegar
                </ButtonLink>
              </div>
            </Reveal>

            <Reveal delay={0.24}>
              <div className="mt-10 flex flex-col gap-4 border-t border-ink/15 pt-6 text-sm sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-[0.58rem] font-extrabold uppercase tracking-[0.26em] text-ink/70">
                    WhatsApp
                  </p>
                  <p className="mt-1 font-display text-2xl tracking-wide">
                    {siteConfig.whatsapp.display}
                  </p>
                </div>
                <p className="max-w-xs text-xs leading-relaxed text-ink/70">
                  Atendimento com hora marcada. Chame e garanta o seu horário.
                </p>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-5">
            <Reveal delay={0.12}>
              <p className="mb-4 text-[0.58rem] font-extrabold uppercase tracking-[0.26em] text-ink/70">
                Canais oficiais
              </p>
              <div className="space-y-3">
                {siteConfig.socials.map((social) => {
                  const Icon = socialIcon[social.icon];

                  return (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${social.label} — ${social.description} (abre em nova aba)`}
                      className="group flex items-center gap-4 rounded-2xl border border-ink/15 bg-white/25 p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-ink hover:bg-ink hover:text-white focus-visible:outline-offset-4"
                    >
                      <span className="grid size-12 shrink-0 place-items-center rounded-full bg-ink text-brand transition-colors duration-300 group-hover:bg-brand group-hover:text-ink">
                        <Icon aria-hidden="true" className="size-5" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block font-display text-xl uppercase tracking-wide">
                          {social.label}
                        </span>
                        <span className="mt-0.5 block truncate text-xs text-ink/70 transition-colors group-hover:text-white/60">
                          {social.description}
                        </span>
                      </span>
                      <ArrowUpRight
                        aria-hidden="true"
                        className="size-5 shrink-0 text-ink/55 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand"
                      />
                    </a>
                  );
                })}
              </div>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="mt-6 rounded-2xl border border-ink/15 p-5">
                <p className="text-[0.58rem] font-extrabold uppercase tracking-[0.26em] text-ink/70">
                  Endereço
                </p>
                <address className="mt-2 text-sm not-italic leading-relaxed text-ink/80">
                  {siteConfig.address.lines.map((line) => (
                    <p key={line}>{line}</p>
                  ))}
                </address>
                <p className="mt-2 text-xs leading-relaxed text-ink/70">
                  {siteConfig.address.reference}
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
