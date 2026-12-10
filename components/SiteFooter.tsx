import Link from "next/link";
import { byGroup, owner } from "@/content/site";
import Image from "next/image";

export default function SiteFooter() {
  const disciplinas = byGroup("disciplinas");
  const others = [...byGroup("indicadores"), ...byGroup("sello")];

  return (
    <footer className="relative z-10 -mt-8 rounded-t-[var(--radius-section)] bg-blue text-ink">
      {/* Banda institucional (equivalente a la banda de acreditaciones) */}
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-6 px-5 pb-16 pt-20 text-center md:px-8">
        <p className="max-w-sm text-sm text-ink/75">
          Portafolio de título de {owner.career}, formada en la {owner.university}.
        </p>
        <Image
          src="/brand/logo-uandes.png"
          alt="Universidad de los Andes"
          width={839}
          height={334}
          className="h-auto w-56 md:w-64"
        />
      </div>

      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <h2 className="mx-auto max-w-2xl text-center text-balance text-[clamp(1.6rem,1.2rem+1.4vw,2.4rem)] leading-tight tracking-tight">
          Gracias por recorrer mi portafolio profesional.
        </h2>

        <div className="mt-14 grid gap-10 border-t border-ink/15 pt-10 sm:grid-cols-3">
          <FooterCol title="Explorar">
            <FooterLink href="/">Inicio</FooterLink>
            {others.map((n) => (
              <FooterLink key={n.slug} href={`/${n.slug}`}>
                {n.label}
              </FooterLink>
            ))}
          </FooterCol>
          <FooterCol title="Disciplinas">
            {disciplinas.map((n) => (
              <FooterLink key={n.slug} href={`/${n.slug}`}>
                {n.label}
              </FooterLink>
            ))}
          </FooterCol>
          <FooterCol title="Formación">
            <span className="text-ink">{owner.name}</span>
            <span className="text-ink/80">{owner.career}</span>
            <span className="text-ink/80">{owner.university}</span>
          </FooterCol>
        </div>
      </div>

      {/* Nombre gigante a todo el ancho */}
      <div className="mx-auto max-w-[100rem] px-3 pt-16 md:px-6">
        <svg viewBox="0 0 1000 160" className="display block w-full select-none fill-ink" aria-hidden>
          <text x="0" y="118" fontSize="142" textLength="1000" lengthAdjust="spacingAndGlyphs">
            {owner.short}
          </text>
        </svg>
      </div>

      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-3 px-5 py-8 text-xs text-ink/70 sm:flex-row md:px-8">
        <span>
          © 2026 {owner.name}
        </span>
        <a href="#top" className="hover:text-ink">
          Volver arriba ↑
        </a>
      </div>
    </footer>
  );
}

function FooterCol({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-3 text-[0.95rem]">
      <span className="text-ink/45">{title}</span>
      {children}
    </div>
  );
}

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} className="font-medium text-ink transition-opacity hover:opacity-70">
      {children}
    </Link>
  );
}
