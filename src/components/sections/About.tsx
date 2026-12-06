"use client";

import Image from "next/image";
import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { Check, Quote, Sparkles } from "lucide-react";
import { siteConfig } from "@/config/site";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

const principles = [
  "Corte pensado para o seu rosto e a sua rotina",
  "Acabamento obsessivo, do primeiro fio ao último detalhe",
  "Atendimento sem pressa — e sem fórmula pronta",
];

export function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const mainY = useTransform(
    scrollYProgress,
    [0, 1],
    reduceMotion ? [0, 0] : [36, -36],
  );
  const secondaryY = useTransform(
    scrollYProgress,
    [0, 1],
    reduceMotion ? [0, 0] : [-24, 24],
  );

  return (
    <section
      ref={sectionRef}
      id="sobre"
      aria-labelledby="sobre-title"
      className="section-padding relative overflow-hidden bg-coal"
    >
      <div
        aria-hidden="true"
        className="absolute -right-52 top-0 size-[36rem] rounded-full bg-brand/[0.055] blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-grid opacity-30 [mask-image:linear-gradient(to_bottom,transparent,black,transparent)]"
      />

      <div className="container-page relative">
        <div className="grid items-center gap-16 lg:grid-cols-12 lg:gap-14">
          <div className="relative order-2 lg:order-1 lg:col-span-6">
            <Reveal>
              <div className="relative pb-20 pr-4 sm:pb-24 sm:pr-10">
                <div
                  aria-hidden="true"
                  className="absolute left-4 top-4 h-24 w-24 border-l-2 border-t-2 border-brand/50 sm:left-6 sm:top-6 sm:h-32 sm:w-32"
                />

                <motion.div
                  style={{ y: mainY }}
                  className="relative overflow-hidden rounded-2xl border border-white/10 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.9)]"
                >
                  <div className="relative aspect-[4/3]">
                    <Image
                      src={siteConfig.images.aboutMain.src}
                      alt={siteConfig.images.aboutMain.alt}
                      fill
                      sizes="(max-width: 1024px) 92vw, 48vw"
                      className="object-cover"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-ink/45 via-transparent to-transparent"
                    />
                  </div>
                  <div className="absolute bottom-4 left-4 flex items-center gap-2 rounded-full border border-white/15 bg-ink/70 px-3.5 py-2 backdrop-blur-md">
                    <span className="size-1.5 rounded-full bg-brand" />
                    <span className="text-[0.55rem] font-extrabold uppercase tracking-[0.24em] text-white/80">
                      Nosso espaço
                    </span>
                  </div>
                </motion.div>

                <motion.div
                  style={{ y: secondaryY }}
                  className="absolute -bottom-2 right-0 w-[42%] max-w-[230px] rotate-2 sm:right-2"
                >
                  <div
                    aria-hidden="true"
                    className="absolute -inset-2 rounded-xl border border-brand/40"
                  />
                  <div className="relative overflow-hidden rounded-xl border-4 border-coal shadow-2xl">
                    <div className="relative aspect-[4/5]">
                      <Image
                        src={siteConfig.images.aboutSecondary.src}
                        alt={siteConfig.images.aboutSecondary.alt}
                        fill
                        sizes="(max-width: 1024px) 42vw, 22vw"
                        className="object-cover"
                      />
                    </div>
                  </div>
                </motion.div>

                <div className="absolute -left-3 top-1/2 z-20 hidden -translate-y-1/2 -rotate-90 items-center gap-3 text-[0.55rem] font-extrabold uppercase tracking-[0.36em] text-white/45 xl:flex">
                  <span className="h-px w-8 bg-brand" />
                  Badaro Barber · Estúdio de corte
                </div>
              </div>
            </Reveal>
          </div>

          <div className="order-1 lg:order-2 lg:col-span-6">
            <SectionHeading
              eyebrow="A barbearia"
              title={
                <span id="sobre-title">
                  Não é só um corte.
                  <br />
                  É um <span className="text-brand">ritual</span>.
                </span>
              }
              description="A Badaro Barber nasceu da ideia de que barbearia boa não é só sobre máquina e tesoura. É sobre sacar quem você é, entender o que funciona e executar com precisão."
            />

            <Reveal delay={0.16}>
              <p className="mt-5 max-w-2xl text-pretty text-sm leading-relaxed text-white/50 sm:text-base">
                Aqui, cada corte é pensado para o seu rosto, seu estilo e a sua
                rotina. O ambiente é reservado, a playlist é nossa, o papo é
                livre e o resultado fala por si.
              </p>
            </Reveal>

            <Reveal delay={0.2}>
              <blockquote className="relative mt-9 overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-6 sm:p-7">
                <Quote
                  aria-hidden="true"
                  className="absolute -right-2 -top-2 size-20 rotate-12 text-brand/10"
                />
                <p className="relative max-w-md font-display text-2xl uppercase leading-[1.05] tracking-wide text-white sm:text-3xl">
                  Você chega como está.
                  <br />
                  <span className="text-brand">Sai como quer ser visto.</span>
                </p>
              </blockquote>
            </Reveal>

            <ul className="mt-8 space-y-3">
              {principles.map((principle, index) => (
                <Reveal key={principle} as="li" delay={0.1 + index * 0.06}>
                  <div className="flex items-start gap-3">
                    <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-brand/15 text-brand">
                      <Check aria-hidden="true" className="size-3" strokeWidth={3} />
                    </span>
                    <span className="text-sm leading-relaxed text-white/65">
                      {principle}
                    </span>
                  </div>
                </Reveal>
              ))}
            </ul>

            <Reveal delay={0.2}>
              <div className="mt-9 flex flex-wrap items-center gap-4">
                <ButtonLink href="#servicos" variant="outline">
                  Conheça os serviços
                </ButtonLink>
                <span className="inline-flex items-center gap-2 text-[0.62rem] font-bold uppercase tracking-[0.2em] text-white/50">
                  <Sparkles aria-hidden="true" className="size-3.5 text-brand" />
                  Sem pressa. Sem fórmula pronta.
                </span>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
