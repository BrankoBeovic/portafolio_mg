"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import Placeholder from "./Placeholder";
import { Chevron } from "./PillButton";

/* ---------------- Lightbox ---------------- */

type LightboxState = { src: string; alt: string } | null;
const LightboxCtx = createContext<(s: { src: string; alt: string }) => void>(() => {});

export function LightboxProvider({ children }: { children: React.ReactNode }) {
  const [item, setItem] = useState<LightboxState>(null);
  const close = useCallback(() => setItem(null), []);

  useEffect(() => {
    if (!item) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [item, close]);

  return (
    <LightboxCtx.Provider value={setItem}>
      {children}
      <AnimatePresence>
        {item && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={item.alt}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-ink/85 p-4 md:p-10"
          >
            <button
              type="button"
              onClick={close}
              aria-label="Cerrar"
              className="absolute right-4 top-4 grid size-11 place-items-center rounded-full bg-cream text-2xl text-ink"
            >
              ×
            </button>
            <motion.div
              initial={{ scale: 0.96 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.96 }}
              onClick={(e) => e.stopPropagation()}
              className="aspect-[4/3] w-full max-w-5xl overflow-hidden rounded-[var(--radius-card)]"
            >
              <Placeholder src={item.src} alt={item.alt} className="h-full w-full" sizes="90vw" />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </LightboxCtx.Provider>
  );
}

export function ZoomButton({ src, alt, label = "Ver en grande" }: { src: string; alt: string; label?: string }) {
  const open = useContext(LightboxCtx);
  return (
    <button
      type="button"
      onClick={() => open({ src, alt })}
      className="group inline-flex items-center gap-2 rounded-full border border-ink/80 px-5 py-2.5 text-[0.9rem] font-medium transition-colors hover:bg-ink hover:text-cream"
    >
      {label}
      <Chevron />
    </button>
  );
}

export function ZoomImage({ src, alt, className = "" }: { src: string; alt: string; className?: string }) {
  const open = useContext(LightboxCtx);
  return (
    <button
      type="button"
      onClick={() => open({ src, alt })}
      aria-label={`Ampliar: ${alt}`}
      className={`block w-full cursor-zoom-in overflow-hidden rounded-[var(--radius-card)] ${className}`}
    >
      <Placeholder src={src} alt={alt} className="h-full w-full transition-transform duration-700 hover:scale-[1.02]" />
    </button>
  );
}

/* ---------------- Tabs con tablas ---------------- */

export function TableTabs({ tabs }: { tabs: { label: string; rows: string[][] }[] }) {
  const [active, setActive] = useState(0);
  const tab = tabs[active];
  return (
    <div>
      {tabs.length > 1 && (
        <div role="tablist" className="mb-4 flex flex-wrap gap-2">
          {tabs.map((t, i) => (
            <button
              key={t.label}
              role="tab"
              type="button"
              aria-selected={i === active}
              onClick={() => setActive(i)}
              className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
                i === active ? "bg-ink text-cream" : "bg-cream/70 text-ink hover:bg-cream"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      )}
      <div role="tabpanel" className="max-h-[420px] overflow-auto rounded-xl bg-cream/80">
        <table className="table-tqs">
          <tbody>
            {tab.rows.map((r, i) => (
              <tr key={i}>
                {r.map((c, j) => (
                  <td key={j} className={j === 0 ? "whitespace-nowrap font-medium text-ink" : "text-ink-soft"}>
                    {c}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/* ---------------- Carta desplegable ---------------- */

export function Disclosure({
  label,
  children,
  actions,
}: {
  label: string;
  children: React.ReactNode;
  actions?: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);
  return (
    <div>
      <div className="flex flex-wrap gap-3">
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          className="group inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-[0.9rem] font-medium text-cream transition-colors hover:bg-ink/85"
        >
          {open ? "Cerrar carta" : label}
          <Chevron className={open ? "rotate-90" : ""} />
        </button>
        {actions}
      </div>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <div className="mt-6 rounded-xl bg-cream p-6 italic md:p-8">{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ---------------- Video de YouTube (carga diferida) ---------------- */

export function YouTube({ id, title }: { id: string; title: string }) {
  const [play, setPlay] = useState(false);
  return (
    <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-ink">
      {play ? (
        <iframe
          className="absolute inset-0 h-full w-full"
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
          title={title}
          allow="autoplay; encrypted-media; picture-in-picture"
          allowFullScreen
        />
      ) : (
        <button type="button" onClick={() => setPlay(true)} className="group absolute inset-0" aria-label={`Reproducir: ${title}`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`https://img.youtube.com/vi/${id}/hqdefault.jpg`}
            alt=""
            className="h-full w-full object-cover opacity-90 transition-transform duration-700 group-hover:scale-[1.03]"
          />
          <span className="absolute left-1/2 top-1/2 inline-flex -translate-x-1/2 -translate-y-1/2 items-center gap-2 rounded-full bg-cream px-5 py-2.5 text-[0.95rem] font-medium text-ink shadow-lg">
            Ver ahora
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden>
              <path d="M3 1.5v9l7-4.5z" />
            </svg>
          </span>
        </button>
      )}
    </div>
  );
}
