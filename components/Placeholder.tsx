import Image from "next/image";
import { imagePositions, resolveImage } from "@/content/images";

type Props = {
  /** Clave de imagen (ruta del portafolio original) o descripción */
  src?: string;
  alt?: string;
  className?: string;
  tone?: "light" | "dark";
  /** Color base del placeholder claro */
  toneColor?: string;
  sizes?: string;
  priority?: boolean;
};

/** Sin posición propia si la clase ya trae absolute/fixed (si no, "relative" la anularía). */
const pos = (cls: string) => (/\b(absolute|fixed)\b/.test(cls) ? "" : "relative");

/**
 * Esquinas redondeadas por defecto. Quedan rectas solo los fondos a sangre (absolute inset-0,
 * como el hero) o si la clase ya define su propio rounded-*.
 */
const round = (cls: string) =>
  /\binset-0\b/.test(cls) || /\brounded-/.test(cls) ? "" : "rounded-[var(--radius-card)]";

/**
 * Muestra la imagen real si está registrada en content/images.ts;
 * si no, un placeholder con el nombre del archivo esperado.
 * El contenedor padre controla el tamaño (usa aspect-ratio o alto fijo).
 */
export default function Placeholder({
  src,
  alt = "",
  className = "",
  tone = "light",
  toneColor,
  sizes = "100vw",
  priority,
}: Props) {
  const real = resolveImage(src);
  if (real) {
    return (
      <div className={`${pos(className)} ${round(className)} overflow-hidden ${className}`}>
        <Image
          src={real}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          placeholder={typeof real === "string" ? "empty" : "blur"}
          className="object-cover"
          style={src && imagePositions[src] ? { objectPosition: imagePositions[src] } : undefined}
        />
      </div>
    );
  }
  const file = src?.split("/").pop();
  return (
    <div
      role="img"
      aria-label={alt || "Imagen pendiente"}
      className={`${pos(className)} ${round(className)} flex items-center justify-center overflow-hidden ${tone === "dark" ? "ph-dark" : "ph"} ${className}`}
      style={toneColor ? ({ "--ph-tone": toneColor } as React.CSSProperties) : undefined}
    >
      <div
        className={`flex max-w-[80%] flex-col items-center gap-2 text-center text-xs tracking-wide ${
          tone === "dark" ? "text-cream/55" : "text-ink/45"
        }`}
      >
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden>
          <rect x="3" y="4" width="18" height="16" rx="2" />
          <circle cx="9" cy="10" r="2" />
          <path d="m21 16-5-5-9 9" />
        </svg>
        <span className="font-medium">{alt || "Imagen"}</span>
        {file && <span className="break-all opacity-80">{file}</span>}
      </div>
    </div>
  );
}
