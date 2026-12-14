"use client";

import { useCallback, useEffect, useState } from "react";
import Image, { type StaticImageData } from "next/image";
import { AnimatePresence, motion } from "motion/react";
import PillButton, { Chevron } from "./PillButton";

/**
 * Organizador gráfico: imagen alta con texto pequeño.
 * Se muestra completa (sin recortar) y, al tocarla, se abre un visor a pantalla
 * completa donde se lee en grande y se recorre con scroll.
 */
export default function Organizer({
  image,
  alt,
  fileName,
  next,
}: {
  image: StaticImageData;
  alt: string;
  fileName: string;
  /** Página siguiente del recorrido: botón a la derecha de las acciones. */
  next?: { href: string; label: string };
}) {
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    if (!open) return;
    const prev = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, close]);

  return (
    <>
      <div className="mb-10 flex flex-wrap gap-3">
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="group inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-[0.9rem] font-medium tracking-tight text-cream transition-colors hover:bg-ink/85"
        >
          Ver en grande <Chevron />
        </button>
        <a
          href={image.src}
          download={fileName}
          className="group inline-flex items-center gap-2 rounded-full border border-ink/80 px-5 py-2.5 text-[0.9rem] font-medium tracking-tight transition-colors hover:bg-ink hover:text-cream"
        >
          Descargar imagen
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
            <path d="M6 1.5v7M3 5.5l3 3 3-3M2 10.5h8" />
          </svg>
        </a>
        {next && (
          <PillButton href={next.href} external={false} className="md:ml-auto">
            <span aria-hidden>Siguiente</span>
            <span className="sr-only">Siguiente: {next.label}</span>
          </PillButton>
        )}
      </div>

      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label={`Ampliar: ${alt}`}
        className="block w-full cursor-zoom-in overflow-hidden rounded-[var(--radius-card)] bg-cream shadow-[0_24px_60px_-30px_rgba(26,26,26,0.45)] ring-1 ring-ink/10"
      >
        <Image
          src={image}
          alt={alt}
          sizes="(min-width: 1280px) 1216px, calc(100vw - 40px)"
          quality={90}
          placeholder="blur"
          className="h-auto w-full"
        />
      </button>
      <p className="mt-4 text-sm text-ink-soft md:hidden">Toca la imagen para verla en grande.</p>

      <AnimatePresence>
        {open && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={alt}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
            className="fixed inset-0 z-[60] overflow-auto overscroll-contain bg-ink/90"
          >
            <button
              type="button"
              onClick={close}
              aria-label="Cerrar"
              className="fixed right-4 top-4 z-10 grid size-11 place-items-center rounded-full bg-cream text-2xl text-ink shadow-lg"
            >
              ×
            </button>
            {/* En pantallas chicas la imagen mantiene un ancho mínimo legible y se recorre en ambos sentidos. */}
            <motion.div
              initial={{ y: 24 }}
              animate={{ y: 0 }}
              exit={{ y: 24 }}
              onClick={(e) => e.stopPropagation()}
              className="mx-auto w-[max(100%,56rem)] max-w-[100rem] px-4 py-16 md:w-full md:px-8 md:py-20"
            >
              <Image
                src={image}
                alt={alt}
                sizes="(min-width: 1600px) 1600px, (min-width: 768px) 100vw, 896px"
                quality={90}
                className="h-auto w-full rounded-[var(--radius-card)]"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
