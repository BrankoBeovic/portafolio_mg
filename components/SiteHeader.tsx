"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { byGroup, getNav, owner } from "@/content/site";
import { Chevron } from "./PillButton";

export default function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  const [openedAt, setOpenedAt] = useState(pathname);
  const [discOpen, setDiscOpen] = useState(false);

  // Cierra el menú al cambiar de ruta
  if (open && openedAt !== pathname) setOpen(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > window.innerHeight * 0.75);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const light = !solid && !open;
  // En una página interior, al pasar su portada el centro muestra el nombre de la página.
  const page = getNav(pathname.replace(/^\//, ""));
  const showPage = Boolean(page) && solid && !open;
  const centerText = showPage && page ? page.label : owner.short;
  const disciplinas = byGroup("disciplinas");
  const others = [...byGroup("indicadores"), ...byGroup("sello")];

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${
          light ? "text-cream" : "bg-cream/95 text-ink backdrop-blur-sm"
        }`}
      >
        <div className="mx-auto grid h-16 grid-cols-[1fr_auto_1fr] items-center px-5 md:h-20 md:px-8">
          <Link href="/" aria-label="Inicio · Universidad de los Andes" className="justify-self-start">
            {/* Logo de la universidad: blanco sobre la foto del hero, oscuro sobre crema */}
            <Image
              src="/brand/logo-uandes.png"
              alt="Universidad de los Andes"
              width={839}
              height={334}
              priority
              className={`h-9 w-auto transition-[filter] duration-500 md:h-12 ${light ? "brightness-0 invert" : ""}`}
            />
          </Link>
          <Link
            href={showPage ? "#top" : "/"}
            aria-label={showPage ? `${centerText}: volver al inicio de la página` : "Inicio"}
            className="display grid max-w-[52vw] place-items-center text-center text-xl tracking-tight md:max-w-[46vw] md:text-[1.7rem]"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={centerText}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25, ease: "easeOut" }}
                className="block max-w-full truncate"
              >
                {centerText}
              </motion.span>
            </AnimatePresence>
          </Link>
          <button
            type="button"
            onClick={() => {
              setOpenedAt(pathname);
              setOpen((v) => !v);
            }}
            aria-expanded={open}
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
            className="relative size-9 justify-self-end"
          >
            <span
              className={`absolute left-1.5 right-1.5 h-px bg-current transition-transform duration-300 ${
                open ? "top-1/2 rotate-45" : "top-[40%]"
              }`}
            />
            <span
              className={`absolute left-1.5 right-1.5 h-px bg-current transition-transform duration-300 ${
                open ? "top-1/2 -rotate-45" : "top-[60%]"
              }`}
            />
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.nav
            key="menu"
            aria-label="Navegación principal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 flex flex-col overflow-y-auto bg-cream px-5 pb-8 pt-24 text-ink md:px-8 md:pt-28"
          >
            <ul className="mx-auto w-full max-w-5xl">
              <MenuRow href="/" label="Inicio" i={0} onNavigate={() => setOpen(false)} />
              <motion.li
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.05 * 1 + 0.1 }}
                className="border-b border-line"
              >
                <button
                  type="button"
                  onClick={() => setDiscOpen((v) => !v)}
                  aria-expanded={discOpen}
                  className="group flex w-full items-center justify-between py-4 text-left text-xl tracking-tight md:py-5 md:text-3xl"
                >
                  Disciplinas
                  <Chevron className={`size-4 transition-transform ${discOpen ? "rotate-90" : ""}`} />
                </button>
                <AnimatePresence initial={false}>
                  {discOpen && (
                    <motion.ul
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden"
                    >
                      {disciplinas.map((d) => (
                        <li key={d.slug}>
                          <Link
                            href={`/${d.slug}`}
                            onClick={() => setOpen(false)}
                            className="group flex items-center gap-3 pb-4 pl-1 text-base text-ink-soft hover:text-ink md:text-lg"
                          >
                            <span className="size-2.5 rounded-full" style={{ background: `var(--${d.accent})` }} />
                            {d.label}
                          </Link>
                        </li>
                      ))}
                    </motion.ul>
                  )}
                </AnimatePresence>
              </motion.li>
              {others.map((n, i) => (
                <MenuRow key={n.slug} href={`/${n.slug}`} label={n.label} i={i + 2} onNavigate={() => setOpen(false)} />
              ))}
            </ul>

            <div className="mx-auto mt-auto w-full max-w-5xl pt-16">
              <div className="flex flex-col gap-2 border-b border-line pb-6 text-sm text-ink-soft">
                <span>{owner.name}</span>
                <span>
                  {owner.career} · {owner.university}
                </span>
              </div>
              <Link
                href="/#disciplinas"
                onClick={() => setOpen(false)}
                className="group mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-ink py-3.5 text-sm font-medium text-cream"
              >
                Ver disciplinas <Chevron />
              </Link>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  );
}

function MenuRow({ href, label, i, onNavigate }: { href: string; label: string; i: number; onNavigate: () => void }) {
  return (
    <motion.li
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.05 * i + 0.1 }}
      className="border-b border-line"
    >
      <Link
        href={href}
        onClick={onNavigate}
        className="group flex items-center justify-between py-4 text-xl tracking-tight md:py-5 md:text-3xl"
      >
        {label}
        <Chevron className="size-4" />
      </Link>
    </motion.li>
  );
}
