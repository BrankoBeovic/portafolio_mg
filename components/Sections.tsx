import { Fragment } from "react";
import type { Accent, Section } from "@/content/types";
import { accentVar } from "@/content/site";
import Blocks from "./Blocks";
import Placeholder from "./Placeholder";
import { horizontalImages } from "@/content/images";
import PillButton from "./PillButton";
import Reveal from "./Reveal";
import { ZoomImage } from "./Interactive";

export const slugify = (s: string) =>
  s
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

const container = "mx-auto w-full max-w-7xl px-5 md:px-8";

function Eyebrow({ children }: { children?: React.ReactNode }) {
  if (!children) return null;
  return (
    <p className="mb-5 flex items-center gap-2 text-sm font-medium tracking-tight text-ink-soft">
      <span className="size-1.5 rounded-full bg-ink" />
      {children}
    </p>
  );
}

function H2({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <Reveal as="h2" className={`text-[length:var(--text-h2)] leading-[var(--text-h2--line-height)] tracking-[var(--text-h2--letter-spacing)] text-ink text-balance ${className}`}>
      {children}
    </Reveal>
  );
}

/** Sección de color con esquinas superiores redondeadas que se superpone a la anterior. */
export function ColorShell({
  accent,
  children,
  className = "",
  id,
}: {
  accent: Accent;
  children: React.ReactNode;
  className?: string;
  id?: string;
}) {
  return (
    <section
      id={id}
      className={`relative -mt-8 rounded-t-[var(--radius-section)] pb-28 pt-24 md:pb-40 md:pt-32 ${className}`}
      style={{ background: accentVar[accent] }}
    >
      {children}
    </section>
  );
}

/** Lista con divisores — estilo "Adapted to your child". */
export function FichaSection({ section }: { section: Section }) {
  return (
    <section className={`${container} py-24 md:py-36`}>
      <Eyebrow>{section.eyebrow}</Eyebrow>
      <H2 className="mb-10 md:mb-14">{section.title}</H2>
      <div className="prose-tqs">
        <Blocks blocks={section.blocks} />
      </div>
    </section>
  );
}

/** Sección de color: título arriba, imagen fija a la izquierda y texto a la derecha. */
export function ProseSplit({ section, accent, imageKey }: { section: Section; accent: Accent; imageKey: string }) {
  return (
    <ColorShell accent={accent} id={slugify(section.title)}>
      <div className={container}>
        <Eyebrow>{section.eyebrow}</Eyebrow>
        <H2 className="mb-14 max-w-4xl md:mb-20">{section.title}</H2>
        <div className="grid gap-10 md:grid-cols-12 md:gap-12">
          <div className="md:col-span-5">
            <div className="md:sticky md:top-28">
              <Placeholder src={imageKey} alt={`Foto: ${section.title}`} className="aspect-[4/5] w-full" toneColor="white" />
            </div>
          </div>
          <div className="prose-tqs md:col-span-6 md:col-start-7">
            <Blocks blocks={section.blocks} />
          </div>
        </div>
      </div>
    </ColorShell>
  );
}

type Side = "left" | "right";

/** Foto flotante dentro del texto: a lo ancho en móvil, a un costado desde md. */
function FlowPhoto({ src, alt, side, toneColor }: { src: string; alt: string; side: Side; toneColor?: string }) {
  const float =
    side === "left" ? "md:float-left md:mr-10 lg:mr-14" : "md:float-right md:ml-10 lg:ml-14";
  return (
    <figure className={`!my-10 md:clear-both md:!mb-8 md:!mt-1.5 md:w-[42%] ${float}`}>
      <Placeholder
        src={src}
        alt={alt}
        toneColor={toneColor}
        className={`aspect-[4/3] w-full rounded-[var(--radius-card)] ${horizontalImages.has(src) ? "md:aspect-[4/3]" : "md:aspect-[3/4]"}`}
        sizes="(min-width: 768px) 42vw, 100vw"
      />
    </figure>
  );
}

/** Reparte los bloques en tramos de `every` y antepone una foto a cada tramo, alternando el lado. */
export function chunk<T>(items: T[], every: number) {
  const out: T[][] = [];
  for (let i = 0; i < items.length; i += every) out.push(items.slice(i, i + every));
  // Un tramo final muy corto se une al anterior para no dejar una foto colgando.
  if (out.length > 1 && out[out.length - 1].length < 2) out[out.length - 2].push(...out.pop()!);
  return out;
}

/**
 * Texto a lo ancho con fotos que se alternan a izquierda y derecha.
 * Con `accent` va sobre una sección de color; sin él, sobre crema.
 * `every` = cada cuántos bloques aparece una foto (Infinity = una sola foto al inicio).
 */
export function ProseFlow({
  section,
  imageBase,
  accent,
  startSide = "left",
  every = 4,
  children,
}: {
  section: Section;
  imageBase: string;
  accent?: Accent;
  startSide?: Side;
  every?: number;
  children?: React.ReactNode;
}) {
  const parts = chunk(section.blocks, every);
  const flip = (i: number): Side => ((i % 2 === 0) === (startSide === "left") ? "left" : "right");
  const body = (
    <div className={container}>
      <Eyebrow>{section.eyebrow}</Eyebrow>
      <H2 className="mb-12 max-w-4xl md:mb-16">{section.title}</H2>
      <div className="prose-tqs flow-root [&_ol]:overflow-hidden [&_ul]:overflow-hidden">
        {parts.map((blocks, i) => (
          <Fragment key={i}>
            <FlowPhoto
              src={`${imageBase}${parts.length > 1 ? `-${i + 1}` : ""}.jpg`}
              alt={`Foto: ${section.title}`}
              side={flip(i)}
              toneColor={accent ? "white" : undefined}
            />
            <Blocks blocks={blocks} />
          </Fragment>
        ))}
      </div>
      {children}
    </div>
  );

  if (accent) {
    return (
      <ColorShell accent={accent} id={slugify(section.title)}>
        {body}
      </ColorShell>
    );
  }
  return (
    <section id={slugify(section.title)} className="py-24 md:py-36">
      {body}
    </section>
  );
}

/** Sección crema: título grande fijo a la izquierda y texto a la derecha. */
export function ProseHeadingLeft({ section }: { section: Section }) {
  return (
    <section id={slugify(section.title)} className={`${container} py-24 md:py-36`}>
      <div className="grid gap-10 md:grid-cols-12 md:gap-12">
        <div className="md:col-span-5">
          <div className="md:sticky md:top-28">
            <Eyebrow>{section.eyebrow}</Eyebrow>
            <H2>{section.title}</H2>
          </div>
        </div>
        <div className="prose-tqs md:col-span-6 md:col-start-7">
          <Blocks blocks={section.blocks} />
        </div>
      </div>
    </section>
  );
}

/** Palabra gigante en serif centrada (estilo "Pathways"). */
export function GiantWord({ children }: { children: React.ReactNode }) {
  return (
    <Reveal
      as="h2"
      y={60}
      className="display overflow-x-clip px-3 py-[0.08em] text-center text-[length:var(--text-giant)] leading-[var(--text-giant--line-height)] tracking-[var(--text-giant--letter-spacing)] text-ink"
    >
      {children}
    </Reveal>
  );
}

/** Materiales de la implementación: palabra gigante + tarjetas de color. */
export function MaterialsSection({ section, accentStart = 0 }: { section: Section; accentStart?: number }) {
  return (
    <section id="evidencias" className="py-24 md:py-36">
      <GiantWord>Evidencias</GiantWord>
      <div className={`${container} mt-14 md:mt-20`}>
        <div className="mb-10 flex flex-col justify-between gap-4 border-b border-line pb-6 md:flex-row md:items-end">
          <div>
            <Eyebrow>{section.eyebrow}</Eyebrow>
            <h3 className="text-[1.6rem] leading-tight tracking-tight md:text-[2rem]">{section.title}</h3>
          </div>
        </div>
        <div className="flex flex-col gap-6">
          <Blocks blocks={section.blocks} accentStart={accentStart} />
        </div>
      </div>
    </section>
  );
}

/** Cierre: tarjeta lavanda sobre una foto a todo el ancho (estilo "The right fit?"). */
export function ClosingSection({ section, imageKey }: { section: Section; imageKey: string }) {
  return (
    <section className="relative overflow-hidden py-20 md:py-32">
      <Placeholder src={imageKey} alt="Foto de fondo" tone="dark" className="absolute inset-0 h-full w-full" />
      <div className="absolute inset-0 bg-ink/20 backdrop-blur-[2px]" />
      <div className="relative mx-auto w-full max-w-4xl px-5 md:px-8">
        <Reveal className="rounded-[var(--radius-card)] bg-lavender p-7 md:p-12">
          <Eyebrow>{section.eyebrow}</Eyebrow>
          <h2 className="mb-8 text-[length:var(--text-h2)] leading-[var(--text-h2--line-height)] tracking-[var(--text-h2--letter-spacing)] text-balance">
            {section.title}
          </h2>
          <div className="prose-tqs">
            <Blocks blocks={section.blocks} />
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/** Organizador gráfico: sección salvia con imagen ampliable. */
export function OrganizerSection({ section, accent = "sage" }: { section: Section; accent?: Accent }) {
  const img = section.blocks.find((b) => b.type === "image");
  const btn = section.blocks.find((b) => b.type === "button");
  const text = section.blocks.filter((b) => b.type === "p");
  return (
    <ColorShell accent={accent} className="!pb-36">
      <div className={container}>
        <div className="grid gap-8 md:grid-cols-12">
          <div className="md:col-span-5">
            <Eyebrow>{section.eyebrow}</Eyebrow>
            <H2>{section.title}</H2>
          </div>
          <div className="prose-tqs md:col-span-6 md:col-start-7 md:pt-4">
            <Blocks blocks={text} />
            {btn && btn.type === "button" && (
              <div className="pt-2">
                <PillButton href={btn.href}>{btn.label}</PillButton>
              </div>
            )}
          </div>
        </div>
        {img && img.type === "image" && (
          <Reveal className="mt-14">
            <ZoomImage src={img.src} alt={img.alt || section.title} className="aspect-[16/9] rounded-[var(--radius-card)]" />
          </Reveal>
        )}
      </div>
    </ColorShell>
  );
}

/** Referencias bibliográficas. */
export function ReferencesSection({ section }: { section: Section }) {
  const list = section.blocks.find((b) => b.type === "list");
  return (
    <section className={`${container} pb-28 pt-24 md:pb-36`}>
      <div className="grid gap-8 md:grid-cols-12">
        <h2 className="min-w-0 text-[1.6rem] leading-tight tracking-tight md:col-span-4 md:text-[2rem]">{section.title}</h2>
        <ul className="min-w-0 border-t border-line md:col-span-8">
          {list?.type === "list" &&
            list.items.map((r, k) => (
              <li
                key={k}
                className="border-b border-line py-4 pl-8 -indent-8 text-[0.98rem] leading-relaxed text-ink-soft [overflow-wrap:anywhere]"
                dangerouslySetInnerHTML={{ __html: r }}
              />
            ))}
        </ul>
      </div>
    </section>
  );
}

/** Banda de foto a todo el ancho entre secciones. */
export function PhotoBreak({ imageKey, alt }: { imageKey: string; alt: string }) {
  return (
    <div className={`${container} py-10`}>
      <Reveal>
        <Placeholder src={imageKey} alt={alt} className="aspect-[16/10] w-full md:aspect-[16/9]" />
      </Reveal>
    </div>
  );
}
