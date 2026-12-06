import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/ButtonLink";

export const metadata: Metadata = {
  title: "Página não encontrada",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <section className="relative flex min-h-[100svh] items-center overflow-hidden bg-ink">
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-grid opacity-60 [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]"
      />
      <div
        aria-hidden="true"
        className="absolute left-1/2 top-1/2 size-[30rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand/10 blur-[120px]"
      />

      <div className="container-page relative py-32 text-center">
        <p className="text-[0.65rem] font-extrabold uppercase tracking-[0.32em] text-brand">
          Erro 404
        </p>
        <p
          aria-hidden="true"
          className="mt-4 font-display text-[clamp(8rem,28vw,20rem)] leading-[0.75] tracking-tighter text-outline-brand"
        >
          404
        </p>
        <h1 className="mt-6 font-display text-4xl uppercase tracking-wide text-white sm:text-5xl">
          Esse corte não existe.
        </h1>
        <p className="mx-auto mt-4 max-w-md text-pretty text-sm leading-relaxed text-white/50 sm:text-base">
          A página que você procurou saiu de linha. Volta para o início e
          escolhe outro caminho — a régua continua lá.
        </p>
        <div className="mt-8 flex justify-center">
          <ButtonLink href="/" size="lg">
            Voltar para o início
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
