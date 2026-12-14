import type { Accent, Section } from "@/content/types";
import type { StaticImageData } from "next/image";
import type { Documentos } from "@/content/documentos";
import Organizer from "./Organizer";
import PdfSlots from "./PdfSlots";
import { chunk, ColorShell, ProseFlow, ProseSplit, ReferencesSection, slugify } from "./Sections";

type Side = "left" | "right";

const cycle: Accent[] = ["yellow", "sage", "coral", "lavender"];

/**
 * Layout de cada sección del documento:
 * - 01: sección de color, foto fija a la izquierda y texto a la derecha.
 * - 02: lo contrario de 01: sobre crema, texto a lo ancho y foto a la derecha.
 *       Si es «Evidencia(s)», los PDF de planificación y evaluación van al final de ella.
 * - 03 en adelante: texto a lo ancho con fotos alternadas a izquierda y derecha,
 *       alternando sección de color y sección crema.
 */
export default function PageSections({
  slug,
  sections,
  accent,
  docs,
  organizer,
  title,
  next,
}: {
  slug: string;
  sections: Section[];
  accent: Accent;
  docs?: Documentos;
  /** Organizador gráfico: va al inicio, justo después del criterio del perfil de egreso. */
  organizer?: StaticImageData;
  title: string;
  /** Página siguiente, para el botón «Siguiente» junto al organizador. */
  next?: { href: string; label: string };
}) {
  const start = cycle.indexOf(accent);
  const body = sections.filter((s) => !/referencias/i.test(s.title));
  const refs = sections.find((s) => /referencias/i.test(s.title));
  const evidenceIdx = body.findIndex((s) => /^evidencia/i.test(s.title));
  const pdfAt = docs ? (evidenceIdx >= 0 ? evidenceIdx : 1) : -1;

  const everyFor = (n: number) => (n === 1 ? Infinity : 4);
  // Lado de la primera foto de cada sección: alterna de forma continua a lo largo de toda la página
  // (01 la tiene a la izquierda, así que la de 02 va a la derecha).
  const startSides = body.reduce<Side[]>((acc, _s, n) => {
    if (n === 0) return [...acc, "left"];
    const prev = acc[n - 1];
    const prevCount = n === 1 ? 1 : chunk(body[n - 1].blocks, everyFor(n - 1)).length;
    return [...acc, prevCount % 2 === 1 ? (prev === "left" ? "right" : "left") : prev];
  }, []);

  return (
    <>
      {organizer && (
        <ColorShell accent={accent === "lavender" ? "sage" : "lavender"} id="organizador-grafico">
          <div className="mx-auto w-full max-w-7xl px-5 md:px-8">
            <div className="mb-10 grid gap-6 md:mb-12 md:grid-cols-12">
              <div className="md:col-span-7">
                <p className="mb-5 flex items-center gap-2 text-sm font-medium tracking-tight text-ink-soft">
                  <span className="size-1.5 rounded-full bg-ink" />
                  Síntesis
                </p>
                <h2 className="text-[length:var(--text-h2)] leading-[var(--text-h2--line-height)] tracking-[var(--text-h2--letter-spacing)] text-balance">
                  Organizador gráfico
                </h2>
              </div>
              <p className="text-[length:var(--text-body)] text-ink-soft md:col-span-5 md:self-end">
                La fundamentación, la experiencia y su análisis en un solo esquema.
              </p>
            </div>
            <Organizer image={organizer} alt={`Organizador gráfico: ${title}`} fileName={`Organizador gráfico - ${title}.png`} next={next} />
          </div>
        </ColorShell>
      )}
      {body.map((s, n) => {
        const section = s;
        const img = `${slug}/${slugify(s.title)}`;
        const pdfs = n === pdfAt && docs ? <PdfSlots docs={docs} /> : null;
        const color = n % 2 === 0 ? cycle[(start + n / 2) % cycle.length] : undefined;

        if (n === 0 && !pdfs) {
          return <ProseSplit key={s.title} section={section} accent={color!} imageKey={`${img}.jpg`} />;
        }
        return (
          <ProseFlow
            key={s.title}
            section={section}
            imageBase={img}
            accent={color}
            startSide={startSides[n]}
            every={everyFor(n)}
          >
            {pdfs}
          </ProseFlow>
        );
      })}
      {refs && <ReferencesSection section={refs} />}
    </>
  );
}
