import { Clock, MapPin, Navigation } from "lucide-react";
import { siteConfig } from "@/config/site";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";

export function Location() {
  return (
    <section
      id="localizacao"
      aria-labelledby="localizacao-title"
      className="section-padding relative overflow-hidden bg-ink"
    >
      <div
        aria-hidden="true"
        className="absolute -left-32 top-20 size-[26rem] rounded-full bg-brand/[0.055] blur-[110px]"
      />

      <div className="container-page relative">
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="Localização"
              title={
                <span id="localizacao-title">
                  Onde a régua
                  <br />
                  <span className="text-brand">acontece</span>.
                </span>
              }
              description="Chega mais. Estamos no coração da cidade, com acesso fácil e um ambiente pensado para você relaxar antes mesmo de sentar na cadeira."
            />

            <Reveal delay={0.15}>
              <div className="mt-8 rounded-2xl border border-white/10 bg-white/[0.03] p-6">
                <div className="flex items-start gap-4">
                  <span className="grid size-11 shrink-0 place-items-center rounded-full bg-brand/10 text-brand">
                    <MapPin aria-hidden="true" className="size-5" />
                  </span>
                  <div>
                    <p className="text-[0.58rem] font-extrabold uppercase tracking-[0.26em] text-brand">
                      {siteConfig.address.label}
                    </p>
                    <address className="mt-2 space-y-0.5 text-sm not-italic leading-relaxed text-white/70">
                      {siteConfig.address.lines.map((line) => (
                        <p key={line}>{line}</p>
                      ))}
                    </address>
                    <p className="mt-2 text-xs leading-relaxed text-white/55">
                      {siteConfig.address.reference}
                    </p>
                  </div>
                </div>

                <div className="mt-6 border-t border-white/10 pt-5">
                  <div className="flex items-center gap-2 text-[0.58rem] font-extrabold uppercase tracking-[0.26em] text-white/50">
                    <Clock aria-hidden="true" className="size-3.5 text-brand" />
                    Funcionamento
                  </div>
                  <dl className="mt-3 space-y-2">
                    {siteConfig.hours.map((hour) => (
                      <div
                        key={hour.label}
                        className="flex items-center justify-between gap-4 text-sm"
                      >
                        <dt className="text-white/50">{hour.label}</dt>
                        <dd className="font-semibold text-white/80">
                          {hour.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>

                <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                  <ButtonLink
                    href={siteConfig.address.mapsUrl}
                    size="md"
                    className="flex-1"
                    showArrow={false}
                    icon={Navigation}
                  >
                    Como chegar
                  </ButtonLink>
                  <ButtonLink
                    href={siteConfig.whatsapp.url}
                    variant="outline"
                    size="md"
                    className="flex-1"
                    showArrow={false}
                  >
                    <WhatsAppIcon className="mr-1 size-4" />
                    WhatsApp
                  </ButtonLink>
                </div>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.1} className="lg:col-span-7">
            <div className="relative">
              <div
                aria-hidden="true"
                className="absolute -inset-3 rounded-[1.75rem] border border-brand/20"
              />
              <div
                aria-hidden="true"
                className="absolute -bottom-4 -right-4 h-24 w-24 rounded-br-[1.5rem] bg-brand sm:h-32 sm:w-32"
              />

              <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-graphite shadow-[0_30px_80px_-30px_rgba(0,0,0,0.9)]">
                <div className="relative aspect-[4/3] w-full sm:aspect-[16/11]">
                  <iframe
                    src={siteConfig.address.mapsEmbedUrl}
                    title="Mapa da localização da Badaro Barber"
                    loading="lazy"
                    allowFullScreen
                    referrerPolicy="no-referrer-when-downgrade"
                    className="absolute inset-0 h-full w-full grayscale contrast-[1.05] brightness-[0.82] transition-all duration-700 hover:grayscale-0 hover:brightness-100"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/45 via-transparent to-ink/10"
                  />
                </div>

                <div className="absolute left-4 top-4 flex items-center gap-2 rounded-full border border-white/15 bg-ink/80 px-3.5 py-2 backdrop-blur-md">
                  <span className="size-1.5 rounded-full bg-brand" />
                  <span className="text-[0.55rem] font-extrabold uppercase tracking-[0.2em] text-white/80">
                    Mapa
                  </span>
                </div>

                <div className="absolute bottom-4 right-4 hidden max-w-[16rem] rounded-xl border border-white/10 bg-ink/85 p-4 backdrop-blur-md sm:block">
                  <p className="text-[0.55rem] font-extrabold uppercase tracking-[0.24em] text-brand">
                    Badaro Barber
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-white/60">
                    {siteConfig.address.street} · {siteConfig.address.district}
                  </p>
                  <a
                    href={siteConfig.address.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-1 text-[0.6rem] font-bold uppercase tracking-[0.16em] text-brand hover:text-white"
                  >
                    Abrir no Maps
                    <Navigation aria-hidden="true" className="size-3" />
                  </a>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
