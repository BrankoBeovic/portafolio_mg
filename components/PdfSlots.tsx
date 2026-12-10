import type { Documentos, Evidencia } from "@/content/documentos";
import Image from "next/image";
import PillButton from "./PillButton";
import Reveal from "./Reveal";

const colors = ["var(--yellow)", "var(--sage)", "var(--lavender)"];

function FileIcon({ label }: { label: string }) {
  return (
    <svg width="40" height="48" viewBox="0 0 40 48" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden>
      <path d="M6 2h20l12 12v30a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2Z" />
      <path d="M26 2v12h12" />
      <text x="20" y="36" textAnchor="middle" fontSize="8" fontWeight="600" fill="currentColor" stroke="none">
        {label}
      </text>
    </svg>
  );
}

function Reserved({ label, kind }: { label: string; kind: string }) {
  return (
    <div className="flex aspect-[3/4] w-full flex-col items-center justify-center gap-4 rounded-xl border-2 border-dashed border-ink/25 bg-cream/50 p-6 text-center text-ink-soft">
      <FileIcon label={kind} />
      <p className="font-medium text-ink">
        {label} ({kind})
      </p>
      <p className="max-w-[28ch] text-sm">Espacio reservado: el {kind === "PDF" ? "documento" : "video"} se agregará próximamente.</p>
    </div>
  );
}

function CardHead({ label, kind }: { label: string; kind: string }) {
  return (
    <div className="mb-6 flex items-start justify-between gap-4">
      <h3 className="text-[1.6rem] leading-tight tracking-tight md:text-[2rem]">{label}</h3>
      <span className="mt-1 shrink-0 rounded-full border border-ink/25 px-3 py-1 text-xs font-medium">{kind}</span>
    </div>
  );
}

/** Tarjetas de la página: las propias (evidencias) o, si no hay, planificación y evaluación. */
function cardsFor(docs: Documentos): Evidencia[] {
  if (docs.evidencias) return docs.evidencias;
  const base: [string, string | null | undefined][] = [
    ["Planificación", docs.planificacion],
    ["Evaluación", docs.evaluacion],
  ];
  return base.filter(([, href]) => href !== null).map(([titulo, href]) => ({ tipo: "pdf", titulo, href: href ?? "" }));
}

function CardBody({ card }: { card: Evidencia }) {
  if (card.tipo === "galeria") {
    return (
      <div className="flex flex-1 flex-col justify-center gap-5">
        {card.imagenes.map((img) => (
          <a
            key={img.src.src}
            href={img.src.src}
            target="_blank"
            rel="noreferrer"
            aria-label={`Ver en grande: ${img.alt}`}
            className="block cursor-zoom-in overflow-hidden rounded-xl border border-ink/10 bg-white shadow-sm"
          >
            <Image
              src={img.src}
              alt={img.alt}
              sizes="(min-width: 1024px) 420px, (min-width: 768px) 50vw, 100vw"
              quality={90}
              placeholder={img.src.blurDataURL ? "blur" : "empty"}
              className="h-auto w-full transition-transform duration-700 hover:scale-[1.02]"
            />
          </a>
        ))}
      </div>
    );
  }

  if (card.tipo === "enlace") {
    return (
      <>
        <iframe
          src={card.href}
          title={card.titulo}
          className="aspect-[3/4] w-full rounded-xl border border-ink/10 bg-white"
          loading="lazy"
          allowFullScreen
        />
        <div className="mt-6">
          <PillButton href={card.href}>{card.boton}</PillButton>
        </div>
      </>
    );
  }

  if (!card.href) return <Reserved label={card.titulo} kind="PDF" />;
  return (
    <>
      <iframe
        src={`${card.href}#view=FitH`}
        title={`${card.titulo} (PDF)`}
        className="aspect-[3/4] w-full rounded-xl border border-ink/10 bg-white"
        loading="lazy"
      />
      <div className="mt-6">
        <PillButton href={card.href}>Abrir PDF</PillButton>
      </div>
    </>
  );
}

const kindLabel = { pdf: "PDF", enlace: "Enlace", galeria: "Evidencia" } as const;

/**
 * Materiales dentro de la sección Evidencia: las tarjetas de la página
 * (PDF, enlace o imágenes) y, si la página lo declara, el video de la implementación.
 */
export default function PdfSlots({ docs }: { docs: Documentos }) {
  const cards = cardsFor(docs);
  const n = cards.length;
  const grid = n >= 3 ? "md:grid-cols-2 lg:grid-cols-3" : "md:grid-cols-2";

  return (
    <div id="materiales" className={`mt-16 grid scroll-mt-28 gap-6 md:mt-20 ${grid}`}>
      {cards.map((card, i) => {
        const span =
          n === 1
            ? "md:col-span-2 md:mx-auto md:w-[calc(50%-0.75rem)]"
            : n === 3 && i === 2
              ? "md:col-span-2 md:mx-auto md:w-[calc(50%-0.75rem)] lg:col-span-1 lg:w-full"
              : "";
        return (
          <Reveal key={card.titulo} delay={i * 0.08} className={`flex ${span}`}>
            <div className="flex flex-1 flex-col rounded-[var(--radius-card)] p-6 md:p-8" style={{ background: colors[i % colors.length] }}>
              <CardHead label={card.titulo} kind={kindLabel[card.tipo]} />
              <CardBody card={card} />
            </div>
          </Reveal>
        );
      })}

      {docs.video !== undefined && (
        <Reveal delay={0.16} className={`flex md:col-span-2 ${n >= 3 ? "lg:col-span-3" : ""}`}>
          <div className="flex flex-1 flex-col rounded-[var(--radius-card)] p-6 md:p-8" style={{ background: "var(--coral)" }}>
            <CardHead label="Video de la implementación" kind="Video" />
            {docs.video ? (
              <video
                src={docs.video}
                poster={docs.videoPoster}
                controls
                playsInline
                preload="none"
                className="aspect-video w-full rounded-xl bg-ink object-contain"
              >
                Tu navegador no puede reproducir este video.
              </video>
            ) : (
              <Reserved label="Video" kind="Video" />
            )}
          </div>
        </Reveal>
      )}
    </div>
  );
}
