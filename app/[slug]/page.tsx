import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Hero from "@/components/Hero";
import PageSections from "@/components/PageSections";
import PillButton from "@/components/PillButton";
import Reveal from "@/components/Reveal";
import { documentos, organizadores } from "@/content/documentos";
import { loadPage } from "@/content/markdown";
import { getNav, nav, owner, type NavGroup } from "@/content/site";

// Cada página es estática y distinta: no comparten un "app shell" común.
export const instant = false;

const groupLabel: Record<NavGroup, string> = {
  disciplinas: "Disciplina",
  indicadores: "Indicador del perfil de egreso",
  sello: "Sello profesional",
};

export async function generateStaticParams() {
  return nav.map((n) => ({ slug: n.slug }));
}

export async function generateMetadata({ params }: PageProps<"/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const item = getNav(slug);
  return { title: item ? `${item.label} | ${owner.short}` : owner.short };
}

export default async function PortfolioPage({ params }: PageProps<"/[slug]">) {
  const { slug } = await params;
  const item = getNav(slug);
  const page = loadPage(slug);
  if (!item || !page) notFound();

  const idx = nav.findIndex((n) => n.slug === slug);
  const next = nav[(idx + 1) % nav.length];
  const withPdfs = page.meta.materiales !== "no";

  return (
    <>
      <Hero title={page.meta.title ?? item.label} image={`${slug}/portada.jpg`} kicker={groupLabel[item.group]} />

      {/* Criterio del perfil de egreso: mismo lenguaje que las secciones que siguen (etiqueta con punto + texto en sans) */}
      <section className="mx-auto w-full max-w-7xl px-5 pb-32 pt-24 md:px-8 md:pb-40 md:pt-32">
        <p className="mb-5 flex items-center gap-2 text-sm font-medium tracking-tight text-ink-soft">
          <span className="size-1.5 rounded-full bg-ink" />
          {item.group === "sello" ? "Reflexión final" : "Criterio del perfil de egreso"}
        </p>
        <Reveal
          as="p"
          className="max-w-5xl text-[clamp(1.6rem,1.15rem+1.7vw,2.7rem)] leading-[1.2] tracking-[-0.015em] text-ink text-balance"
        >
          {item.group === "sello" ? item.blurb : page.meta.indicador}
        </Reveal>
        {page.meta.evidencia && (
          <Reveal delay={0.1} className="mt-12 grid gap-2 md:mt-16 md:grid-cols-12 md:gap-x-12">
            <p className="text-sm font-medium text-ink-muted md:col-span-5">Evidencia</p>
            <p className="text-[length:var(--text-body)] text-ink-soft md:col-span-6 md:col-start-7">
              {page.meta.evidencia}
            </p>
          </Reveal>
        )}
      </section>

      <PageSections
        slug={slug}
        sections={page.sections}
        accent={item.accent}
        docs={withPdfs ? (documentos[slug] ?? {}) : undefined}
        organizer={organizadores[slug]}
        title={item.label}
        next={{ href: `/${next.slug}`, label: next.label }}
      />

      {/* Siguiente página */}
      <section className="mx-auto w-full max-w-7xl px-5 pb-36 md:px-8">
        <div className="flex flex-col items-start justify-between gap-6 border-t border-line pt-10 md:flex-row md:items-end">
          <div>
            <p className="mb-2 text-sm text-ink-muted">{next.slug === nav[0].slug ? "Volver al inicio del recorrido" : "Siguiente"}</p>
            <p className="display text-[clamp(2rem,1.4rem+3vw,4rem)] leading-[1.1] tracking-tight">{next.label}</p>
          </div>
          <PillButton href={`/${next.slug}`}>Continuar</PillButton>
        </div>
      </section>
    </>
  );
}
