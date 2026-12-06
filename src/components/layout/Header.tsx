"use client";

import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
} from "motion/react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { siteConfig } from "@/config/site";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Logo } from "@/components/ui/Logo";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const reduceMotion = useReducedMotion();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (menuOpen && !dialog.open) {
      dialog.showModal();
    } else if (!menuOpen && dialog.open) {
      dialog.close();
    }
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${
          scrolled
            ? "border-b border-white/10 bg-ink/85 backdrop-blur-xl"
            : "border-b border-transparent bg-transparent"
        }`}
      >
        <div className="container-page flex h-20 items-center justify-between gap-6">
          <a
            href="#inicio"
            aria-label="Badaro Barber — ir para o início"
            className="rounded-sm focus-visible:outline-offset-4"
          >
            <Logo />
          </a>

          <nav aria-label="Navegação principal" className="hidden lg:block">
            <ul className="flex items-center gap-7">
              {siteConfig.nav.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="group relative inline-flex py-2 text-[0.68rem] font-extrabold uppercase tracking-[0.22em] text-white/65 transition-colors hover:text-white"
                  >
                    {item.label}
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-brand transition-transform duration-300 group-hover:scale-x-100"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-3">
            <ButtonLink
              href={siteConfig.whatsapp.url}
              size="sm"
              className="hidden sm:inline-flex"
              showArrow={false}
            >
              <WhatsAppIcon className="mr-0.5 size-4" />
              Agendar
            </ButtonLink>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Abrir menu de navegação"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              className="grid size-11 place-items-center rounded-full border border-white/15 text-white transition-colors hover:border-brand hover:text-brand lg:hidden"
            >
              <Menu aria-hidden="true" className="size-5" />
            </button>
          </div>
        </div>

        <motion.div
          aria-hidden="true"
          style={{ scaleX: progress }}
          className="absolute inset-x-0 bottom-0 h-0.5 origin-left bg-brand"
        />
      </header>

      <dialog
        ref={dialogRef}
        id="mobile-menu"
        aria-label="Menu de navegação"
        onClose={() => setMenuOpen(false)}
        className="fixed inset-0 m-0 h-dvh max-h-none w-screen max-w-none border-0 bg-ink p-0 text-white backdrop:bg-ink"
      >
        <AnimatePresence>
          {menuOpen ? (
            <motion.div
              initial={reduceMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="relative flex h-full flex-col overflow-y-auto bg-ink"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-grid opacity-60"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-24 top-1/4 size-96 rounded-full bg-brand/10 blur-3xl"
              />

              <div className="container-page relative flex h-20 shrink-0 items-center justify-between border-b border-white/10">
                <Logo />
                <button
                  type="button"
                  autoFocus
                  onClick={closeMenu}
                  aria-label="Fechar menu de navegação"
                  className="grid size-11 place-items-center rounded-full border border-white/15 text-white transition-colors hover:border-brand hover:text-brand"
                >
                  <X aria-hidden="true" className="size-5" />
                </button>
              </div>

              <div className="container-page relative flex flex-1 flex-col justify-between gap-10 py-10">
                <nav aria-label="Navegação mobile">
                  <ul className="space-y-1">
                    {siteConfig.nav.map((item, index) => (
                      <motion.li
                        key={item.href}
                        initial={
                          reduceMotion ? false : { opacity: 0, x: -24 }
                        }
                        animate={{ opacity: 1, x: 0 }}
                        transition={{
                          delay: reduceMotion ? 0 : 0.08 + index * 0.06,
                          duration: 0.45,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className="border-b border-white/10"
                      >
                        <a
                          href={item.href}
                          onClick={closeMenu}
                          className="group flex items-center justify-between py-4"
                        >
                          <span className="flex items-baseline gap-4">
                            <span className="text-[0.6rem] font-bold tracking-[0.2em] text-brand">
                              0{index + 1}
                            </span>
                            <span className="font-display text-4xl uppercase tracking-wide transition-colors group-hover:text-brand sm:text-5xl">
                              {item.label}
                            </span>
                          </span>
                          <ArrowUpRight
                            aria-hidden="true"
                            className="size-5 text-white/30 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand"
                          />
                        </a>
                      </motion.li>
                    ))}
                  </ul>
                </nav>

                <div className="space-y-6">
                  <ButtonLink
                    href={siteConfig.whatsapp.url}
                    size="lg"
                    className="w-full"
                    showArrow={false}
                  >
                    <WhatsAppIcon className="mr-0.5 size-4" />
                    Agende seu horário
                  </ButtonLink>

                  <div className="space-y-1 text-sm text-white/50">
                    <p className="font-semibold text-white/80">
                      {siteConfig.address.city} · {siteConfig.address.state}
                    </p>
                    <p>{siteConfig.whatsapp.display}</p>
                    <p>{siteConfig.instagram.handle}</p>
                  </div>


                </div>
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </dialog>
    </>
  );
}
