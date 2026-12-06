"use client";

import Image from "next/image";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import type { Variants } from "motion/react";
import {
  ArrowDown,
  Clock,
  Scissors,
  Sparkles,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { formatPrice } from "@/lib/utils";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Tilt } from "@/components/ui/Tilt";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";

const EASE = [0.22, 1, 0.36, 1] as const;

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.09, delayChildren: 0.12 },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 26 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.75, ease: EASE },
  },
};

const lineVariants: Variants = {
  hidden: { y: "112%" },
  visible: { y: 0, transition: { duration: 0.95, ease: EASE } },
};

const comboService = siteConfig.services.find(
  (service) => service.id === "corte-barba",
);

export function Hero() {
  const reduceMotion = useReducedMotion();
  const { scrollY } = useScroll();
  const imageY = useTransform(
    scrollY,
    [0, 900],
    reduceMotion ? [0, 0] : [0, 70],
  );
  const watermarkY = useTransform(
    scrollY,
    [0, 900],
    reduceMotion ? [0, 0] : [0, 160],
  );

  return (
    <section
      id="inicio"
      aria-labelledby="hero-title"
      className="relative isolate overflow-hidden bg-ink"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-grid opacity-60 [mask-image:linear-gradient(to_bottom,black,transparent_85%)]"
      />
      <div
        aria-hidden="true"
        className="absolute -left-40 top-20 size-[32rem] rounded-full bg-brand/10 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="absolute -right-32 top-1/3 size-[26rem] rounded-full bg-brand/[0.07] blur-[100px]"
      />

      <motion.p
        aria-hidden="true"
        style={{ y: watermarkY }}
        className="pointer-events-none absolute -bottom-10 left-1/2 -translate-x-1/2 select-none whitespace-nowrap font-display text-[clamp(10rem,30vw,26rem)] uppercase leading-none tracking-tighter text-white/[0.025]"
      >
        Badaro
      </motion.p>

      <div className="container-page relative">
        <div className="grid min-h-[100svh] items-center gap-14 pb-24 pt-28 sm:pb-28 sm:pt-32 lg:grid-cols-12 lg:gap-10 lg:pb-24">
          <motion.div
            variants={containerVariants}
            initial={reduceMotion ? false : "hidden"}
            animate="visible"
            className="relative z-10 lg:col-span-7"
          >
            <motion.div
              variants={itemVariants}
              className="mb-7 inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/[0.03] px-4 py-2"
            >
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full rounded-full bg-brand opacity-60 motion-safe:animate-ping" />
                <span className="relative inline-flex size-2 rounded-full bg-brand" />
              </span>
              <span className="text-[0.6rem] font-extrabold uppercase tracking-[0.28em] text-white/70">
                Barbearia urbana & premium
              </span>
            </motion.div>

            <h1
              id="hero-title"
              className="font-display uppercase leading-[0.79] tracking-[-0.015em]"
            >
              <span className="sr-only">
                Badaro Barber — corte preciso, atitude sem desculpas
              </span>
              <span
                aria-hidden="true"
                className="block overflow-hidden pb-1 text-[clamp(5rem,14.5vw,10.75rem)] text-white"
              >
                <motion.span variants={lineVariants} className="block">
                  Badaro
                </motion.span>
              </span>
              <span
                aria-hidden="true"
                className="flex items-center gap-4 overflow-hidden pb-1 text-[clamp(5rem,14.5vw,10.75rem)] text-brand sm:gap-6"
              >
                <motion.span variants={lineVariants} className="block">
                  Barber
                </motion.span>
                <motion.span
                  aria-hidden="true"
                  className="mt-[0.35em] hidden size-[0.16em] shrink-0 rounded-full bg-brand sm:block"
                />
              </span>
            </h1>

            <motion.p
              variants={itemVariants}
              className="mt-6 max-w-xl text-balance text-xl font-semibold leading-snug text-white sm:text-2xl"
            >
              O corte certo muda a forma como você entra em qualquer lugar.
            </motion.p>

            <motion.p
              variants={itemVariants}
              className="mt-4 max-w-lg text-pretty text-sm leading-relaxed text-white/55 sm:text-base"
            >
              Cortes de precisão, barba na régua e uma experiência sem pressa.
              Aqui, o seu estilo não passa batido — ele chega antes de você.
            </motion.p>

            <motion.div
              variants={itemVariants}
              className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center"
            >
              <ButtonLink
                href={siteConfig.whatsapp.url}
                size="lg"
                showArrow={false}
              >
                <WhatsAppIcon className="mr-1 size-4" />
                Agende seu horário
              </ButtonLink>
              <ButtonLink
                href="#servicos"
                variant="outline"
                size="lg"
                showArrow={false}
                icon={ArrowDown}
                iconPosition="right"
              >
                Ver serviços
              </ButtonLink>
            </motion.div>

            <motion.div
              variants={itemVariants}
              className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-white/10 pt-6 text-[0.68rem] font-bold uppercase tracking-[0.16em] text-white/55"
            >
              <span className="inline-flex items-center gap-2">
                <Clock aria-hidden="true" className="size-3.5 text-brand" />
                Atendimento com hora marcada
              </span>
              <span className="inline-flex items-center gap-2">
                <Scissors aria-hidden="true" className="size-3.5 text-brand" />
                Precisão em cada detalhe
              </span>
            </motion.div>
          </motion.div>

          <div className="relative z-10 lg:col-span-5">
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, scale: 0.96, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.15, ease: EASE }}
              style={{ y: imageY }}
              className="relative mx-auto w-full max-w-[440px] lg:max-w-none"
            >
              <div
                aria-hidden="true"
                className="absolute -inset-4 rounded-[2rem] border border-brand/20"
              />
              <div
                aria-hidden="true"
                className="absolute -bottom-5 -right-5 h-28 w-28 rounded-br-[1.75rem] bg-brand sm:h-36 sm:w-36"
              />

              <Tilt intensity={6} className="relative">
                <div className="relative aspect-[4/5] overflow-hidden rounded-[1.5rem] border border-white/10 bg-graphite shadow-[0_40px_100px_-30px_rgba(0,0,0,0.9)]">
                  <Image
                    src={siteConfig.images.hero.src}
                    alt={siteConfig.images.hero.alt}
                    fill
                    priority
                    sizes="(max-width: 1024px) 88vw, 38vw"
                    className="object-cover"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-ink/10"
                  />
                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 sm:p-6">
                    <div>
                      <p className="text-[0.58rem] font-extrabold uppercase tracking-[0.3em] text-brand">
                        Badaro Barber
                      </p>
                      <p className="mt-1 font-display text-2xl uppercase tracking-wide text-white">
                        Seu estilo, na régua.
                      </p>
                    </div>
                    <span
                      aria-hidden="true"
                      className="grid size-10 shrink-0 place-items-center rounded-full border border-white/20 bg-ink/50 backdrop-blur"
                    >
                      <Sparkles className="size-4 text-brand" />
                    </span>
                  </div>
                </div>

                <motion.div
                  style={{ transform: "translateZ(60px)" }}
                  className="absolute -right-3 top-6 z-20 flex items-center gap-2 rounded-full border border-brand/30 bg-ink/85 px-4 py-2.5 shadow-xl backdrop-blur-md sm:-right-6"
                >
                  <span className="size-1.5 rounded-full bg-brand" />
                  <span className="text-[0.58rem] font-extrabold uppercase tracking-[0.24em] text-white">
                    Agenda aberta
                  </span>
                </motion.div>

                {comboService ? (
                  <motion.div
                    style={{ transform: "translateZ(45px)" }}
                    className="absolute -bottom-6 left-4 z-20 rounded-xl border border-white/10 bg-ink/90 p-4 shadow-2xl backdrop-blur-md sm:-left-6"
                  >
                    <p className="text-[0.55rem] font-extrabold uppercase tracking-[0.28em] text-white/55">
                      Mais pedido
                    </p>
                    <div className="mt-1.5 flex items-end gap-2">
                      <span className="font-display text-2xl uppercase leading-none tracking-wide text-white">
                        Corte + Barba
                      </span>
                      <span className="font-display text-xl leading-none text-brand">
                        {formatPrice(comboService.price)}
                      </span>
                    </div>
                  </motion.div>
                ) : null}
              </Tilt>

              <div
                aria-hidden="true"
                className="absolute -left-7 bottom-28 z-20 hidden size-24 place-items-center rounded-full border border-brand/40 bg-ink/90 backdrop-blur-md md:grid"
              >
                <svg
                  viewBox="0 0 100 100"
                  className="absolute inset-0 size-full motion-safe:animate-spin-slow"
                >
                  <defs>
                    <path
                      id="hero-badge-path"
                      d="M50,50 m-36,0 a36,36 0 1,1 72,0 a36,36 0 1,1 -72,0"
                    />
                  </defs>
                  <text
                    fill="#FFD400"
                    fontSize="8.2"
                    fontWeight="700"
                    letterSpacing="2.1"
                  >
                    <textPath href="#hero-badge-path">
                      CORTE • BARBA • ATITUDE • BADARO BARBER •
                    </textPath>
                  </text>
                </svg>
                <Scissors aria-hidden="true" className="size-6 text-brand" />
              </div>
            </motion.div>
          </div>
        </div>

        <div className="pointer-events-none absolute bottom-7 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-3 lg:flex">
          <span className="text-[0.55rem] font-bold uppercase tracking-[0.34em] text-white/45">
            Role para descobrir
          </span>
          <span className="h-10 w-px overflow-hidden bg-white/10">
            <span className="block h-1/2 w-px bg-brand motion-safe:animate-bounce" />
          </span>
        </div>
      </div>
    </section>
  );
}
