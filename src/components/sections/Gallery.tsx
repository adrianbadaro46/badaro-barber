"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Plus,
  X,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import type { GalleryItem } from "@/config/site";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Gallery() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const reduceMotion = useReducedMotion();

  const activeItem: GalleryItem | undefined =
    activeIndex === null ? undefined : siteConfig.gallery[activeIndex];

  const goTo = useCallback((direction: 1 | -1) => {
    setActiveIndex((current) => {
      if (current === null) return current;
      const total = siteConfig.gallery.length;
      return (current + direction + total) % total;
    });
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (activeIndex !== null && !dialog.open) {
      dialog.showModal();
    } else if (activeIndex === null && dialog.open) {
      dialog.close();
    }
  }, [activeIndex]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => setActiveIndex(null);
    dialog.addEventListener("close", handleClose);
    return () => dialog.removeEventListener("close", handleClose);
  }, []);

  useEffect(() => {
    if (activeIndex === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight") {
        event.preventDefault();
        goTo(1);
      }

      if (event.key === "ArrowLeft") {
        event.preventDefault();
        goTo(-1);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeIndex, goTo]);

  return (
    <section
      id="galeria"
      aria-labelledby="galeria-title"
      className="section-padding relative overflow-hidden bg-coal"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-grid opacity-25 [mask-image:linear-gradient(to_bottom,transparent,black,transparent)]"
      />
      <div
        aria-hidden="true"
        className="absolute -right-40 top-1/3 size-[28rem] rounded-full bg-brand/[0.05] blur-[120px]"
      />

      <div className="container-page relative">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Galeria de cortes"
            title={
              <span id="galeria-title">
                Na régua.
                <br />
                O resultado <span className="text-brand">fala</span>.
              </span>
            }
            description="Uma seleção do que sai da cadeira da Badaro. Clique em qualquer imagem para ver de perto — e imagine o próximo corte com a sua assinatura."
          />

          <Reveal delay={0.18} className="shrink-0">
            <ButtonLink
              href={siteConfig.instagram.url}
              variant="outline"
              size="md"
              external
            >
              Ver no Instagram
            </ButtonLink>
          </Reveal>
        </div>

        <div className="mt-12 columns-1 gap-4 sm:columns-2 lg:mt-16 lg:columns-3">
          {siteConfig.gallery.map((item, index) => (
            <Reveal
              key={item.id}
              delay={0.03 + (index % 3) * 0.06}
              className="mb-4 break-inside-avoid"
            >
              <button
                type="button"
                onClick={() => setActiveIndex(index)}
                aria-label={`Ampliar imagem: ${item.title}`}
                aria-haspopup="dialog"
                className="group relative block w-full overflow-hidden rounded-xl border border-white/10 bg-graphite text-left transition-colors duration-500 hover:border-brand/50 focus-visible:outline-offset-4"
              >
                <div
                  className="relative overflow-hidden"
                  style={{ aspectRatio: `${item.width} / ${item.height}` }}
                >
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 31vw"
                    quality={85}
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.045]"
                  />

                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/5 to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-100"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-brand/0 transition-colors duration-500 group-hover:bg-brand/[0.06]"
                  />

                  <span className="absolute left-4 top-4 rounded-full border border-white/15 bg-ink/60 px-3 py-1.5 text-[0.55rem] font-extrabold uppercase tracking-[0.2em] text-white/80 backdrop-blur-md">
                    {item.tag}
                  </span>

                  <span
                    aria-hidden="true"
                    className="absolute right-4 top-4 grid size-9 translate-y-1 place-items-center rounded-full bg-brand text-ink opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100"
                  >
                    <Plus className="size-4" strokeWidth={2.5} />
                  </span>

                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 sm:p-5">
                    <div>
                      <p className="text-[0.55rem] font-bold uppercase tracking-[0.24em] text-brand">
                        0{index + 1} / {String(siteConfig.gallery.length).padStart(2, "0")}
                      </p>
                      <h3 className="mt-1 font-display text-xl uppercase leading-none tracking-wide text-white sm:text-2xl">
                        {item.title}
                      </h3>
                    </div>
                    <span className="hidden items-center gap-1.5 text-[0.55rem] font-bold uppercase tracking-[0.18em] text-white/50 transition-colors group-hover:text-brand sm:flex">
                      Ampliar
                      <ArrowUpRight aria-hidden="true" className="size-3" />
                    </span>
                  </div>
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      <dialog
        ref={dialogRef}
        aria-labelledby="lightbox-title"
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            dialogRef.current?.close();
          }
        }}
        className="fixed inset-0 m-0 h-dvh max-h-none w-screen max-w-none border-0 bg-transparent p-0 text-white backdrop:bg-black/90 backdrop:backdrop-blur-md"
      >
        {activeItem ? (
          <div className="mx-auto flex h-full w-full max-w-6xl flex-col justify-center px-4 py-6 sm:px-8 sm:py-10">
            <div className="mb-4 flex items-center justify-between gap-4">
              <p className="text-[0.6rem] font-extrabold uppercase tracking-[0.28em] text-brand">
                Galeria ·{" "}
                {String((activeIndex ?? 0) + 1).padStart(2, "0")} /{" "}
                {String(siteConfig.gallery.length).padStart(2, "0")}
              </p>
              <button
                type="button"
                autoFocus
                onClick={() => dialogRef.current?.close()}
                aria-label="Fechar imagem ampliada"
                className="grid size-10 place-items-center rounded-full border border-white/20 text-white transition-colors hover:border-brand hover:text-brand"
              >
                <X aria-hidden="true" className="size-5" />
              </button>
            </div>

            <motion.figure
              key={activeItem.id}
              initial={
                reduceMotion ? false : { opacity: 0, scale: 0.985, y: 8 }
              }
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="flex min-h-0 flex-1 flex-col"
            >
              <div className="flex min-h-0 flex-1 items-center justify-center">
                <Image
                  src={activeItem.src}
                  alt={activeItem.alt}
                  width={activeItem.width}
                  height={activeItem.height}
                  sizes="(max-width: 768px) 96vw, 85vw"
                  quality={90}
                  className="max-h-[68vh] w-auto max-w-full rounded-xl border border-white/10 object-contain shadow-2xl"
                />
              </div>

              <figcaption
                aria-live="polite"
                className="mt-5 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between"
              >
                <div>
                  <p className="text-[0.55rem] font-extrabold uppercase tracking-[0.26em] text-brand">
                    {activeItem.tag}
                  </p>
                  <h3
                    id="lightbox-title"
                    className="mt-1.5 font-display text-2xl uppercase tracking-wide text-white sm:text-3xl"
                  >
                    {activeItem.title}
                  </h3>
                  <p className="mt-1 text-[0.65rem] text-white/50">
                    {activeItem.credit}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => goTo(-1)}
                    aria-label="Imagem anterior"
                    className="grid size-11 place-items-center rounded-full border border-white/20 text-white transition-colors hover:border-brand hover:bg-brand hover:text-ink"
                  >
                    <ChevronLeft aria-hidden="true" className="size-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => goTo(1)}
                    aria-label="Próxima imagem"
                    className="grid size-11 place-items-center rounded-full border border-white/20 text-white transition-colors hover:border-brand hover:bg-brand hover:text-ink"
                  >
                    <ChevronRight aria-hidden="true" className="size-5" />
                  </button>
                </div>
              </figcaption>
            </motion.figure>
          </div>
        ) : null}
      </dialog>
    </section>
  );
}
