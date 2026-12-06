import { ArrowUpRight, Clock, MoveUpRight } from "lucide-react";
import { siteConfig } from "@/config/site";
import { buildServiceWhatsAppUrl } from "@/lib/whatsapp";
import { cn, formatDuration, formatPrice } from "@/lib/utils";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ServiceGlyph } from "@/components/ui/ServiceGlyph";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";

export function Services() {
  return (
    <section
      id="servicos"
      aria-labelledby="servicos-title"
      className="section-padding relative overflow-hidden bg-ink"
    >
      <p
        aria-hidden="true"
        className="pointer-events-none absolute -right-8 top-10 select-none font-display text-[clamp(6rem,20vw,17rem)] uppercase leading-none tracking-tighter text-white/[0.023]"
      >
        Serviços
      </p>
      <div
        aria-hidden="true"
        className="absolute -left-40 bottom-0 size-[30rem] rounded-full bg-brand/[0.06] blur-[120px]"
      />

      <div className="container-page relative">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="O que fazemos"
            title={
              <span id="servicos-title">
                Serviços que
                <br />
                <span className="text-brand">resolvem</span>.
              </span>
            }
            description="Do corte clássico ao fade mais técnico: cada serviço é executado com leitura de rosto, produto certo e acabamento que você percebe no detalhe."
          />

          <Reveal delay={0.18} className="shrink-0">
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 sm:p-6">
              <p className="text-[0.6rem] font-extrabold uppercase tracking-[0.26em] text-brand">
                Na dúvida?
              </p>
              <p className="mt-2 max-w-[15rem] text-sm leading-relaxed text-white/55">
                Chama no WhatsApp e a gente te ajuda a escolher o serviço
                certo.
              </p>
              <ButtonLink
                href={siteConfig.whatsapp.url}
                size="sm"
                variant="ghost"
                className="mt-4 w-full"
                showArrow={false}
              >
                <WhatsAppIcon className="mr-0.5 size-3.5" />
                Falar com a barbearia
              </ButtonLink>
            </div>
          </Reveal>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3">
          {siteConfig.services.map((service, index) => {
            const featured = service.featured === true;

            return (
              <Reveal
                key={service.id}
                delay={0.05 + index * 0.06}
                className={cn(featured && "sm:col-span-2")}
              >
                <a
                  href={buildServiceWhatsAppUrl(service)}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Agendar ${service.name} pelo WhatsApp (abre em nova aba)`}
                  className={cn(
                    "group relative flex h-full min-h-[17rem] flex-col justify-between overflow-hidden rounded-2xl border p-6 transition-all duration-500 focus-visible:outline-offset-4 sm:p-7",
                    featured
                      ? "border-brand bg-brand text-ink hover:shadow-[0_30px_80px_-30px_rgba(255,212,0,0.55)]"
                      : "border-white/10 bg-white/[0.025] text-white hover:-translate-y-1 hover:border-brand/50 hover:bg-white/[0.045]",
                  )}
                >
                  <span
                    aria-hidden="true"
                    className={cn(
                      "pointer-events-none absolute -right-1 -top-5 font-display text-[7rem] leading-none tracking-tighter",
                      featured ? "text-ink/[0.08]" : "text-white/[0.04]",
                    )}
                  >
                    0{index + 1}
                  </span>

                  <div className="relative">
                    <div className="flex items-center justify-between gap-4">
                      <span
                        className={cn(
                          "grid size-12 place-items-center rounded-full border",
                          featured
                            ? "border-ink/20 bg-ink/5"
                            : "border-white/10 bg-white/[0.03] text-brand",
                        )}
                      >
                        <ServiceGlyph icon={service.icon} className="size-5" />
                      </span>

                      <span
                        className={cn(
                          "inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[0.58rem] font-bold uppercase tracking-[0.16em]",
                          featured
                            ? "border-ink/20 text-ink/70"
                            : "border-white/10 text-white/55",
                        )}
                      >
                        <Clock aria-hidden="true" className="size-3" />
                        {formatDuration(service.durationMinutes)}
                      </span>
                    </div>

                    <div className="mt-7 flex flex-wrap items-start gap-3">
                      <h3 className="font-display text-3xl uppercase leading-none tracking-wide sm:text-4xl">
                        {service.name}
                      </h3>
                      {featured ? (
                        <span className="inline-flex items-center rounded-full border border-ink/25 bg-ink/10 px-3 py-1 text-[0.55rem] font-extrabold uppercase tracking-[0.18em] text-ink">
                          Destaque
                        </span>
                      ) : null}
                    </div>
                    <p
                      className={cn(
                        "mt-3 max-w-md text-sm leading-relaxed",
                        featured ? "text-ink/75" : "text-white/55",
                      )}
                    >
                      {service.description}
                    </p>
                  </div>

                  <div
                    className={cn(
                      "relative mt-7 flex items-end justify-between gap-4 border-t pt-5",
                      featured ? "border-ink/15" : "border-white/10",
                    )}
                  >
                    <div>
                      <p
                        className={cn(
                          "text-[0.55rem] font-extrabold uppercase tracking-[0.24em]",
                          featured ? "text-ink/70" : "text-white/50",
                        )}
                      >
                        {service.priceLabel ?? "A partir de"}
                      </p>
                      <p className="mt-1 font-display text-3xl leading-none tracking-wide">
                        {formatPrice(service.price)}
                      </p>
                    </div>

                    <span
                      className={cn(
                        "grid size-10 shrink-0 place-items-center rounded-full border transition-all duration-300",
                        featured
                          ? "border-ink/20 group-hover:bg-ink group-hover:text-brand"
                          : "border-white/15 text-white/60 group-hover:border-brand group-hover:bg-brand group-hover:text-ink",
                      )}
                    >
                      <ArrowUpRight
                        aria-hidden="true"
                        className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      />
                    </span>
                  </div>
                </a>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={0.1}>
          <p className="mt-6 flex flex-wrap items-center gap-2 text-[0.65rem] leading-relaxed text-white/50">
            <MoveUpRight aria-hidden="true" className="size-3.5 text-brand" />
            Chame no WhatsApp para confirmar disponibilidade e agendar seu horário.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
