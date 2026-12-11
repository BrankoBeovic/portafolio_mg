import type { StaticImageData } from "next/image";
import organizadorLenguajeVerbal from "./img/organizador-lenguaje-verbal.png";
import organizadorPensamientoMatematico from "./img/organizador-pensamiento-matematico.png";
import organizadorActualizacionProfesional from "./img/organizador-actualizacion-profesional.png";
import organizadorLenguajesArtisticos from "./img/organizador-lenguajes-artisticos.png";
import organizadorResuelveProblemas from "./img/organizador-resuelve-problemas.png";
import organizadorSello from "./img/organizador-sello-identidad-profesional.png";
import organizadorJuego from "./img/organizador-juego-eje-articulador.png";
import entrevistaEducadora1 from "./img/entrevista-educadora-1.jpg";
import entrevistaEducadora2 from "./img/entrevista-educadora-2.jpg";
import folletoSonrie1 from "./img/folleto-sonrie-conmigo-1.jpg";
import folletoSonrie2 from "./img/folleto-sonrie-conmigo-2.jpg";

export type Documentos = {
  /** null = esta página no tiene ese documento (la tarjeta no se muestra). */
  planificacion?: string | null;
  evaluacion?: string | null;
  /**
   * Video de la implementación, servido desde /public/videos/. "" = espacio reservado;
   * sin la clave, la página no muestra tarjeta de video.
   * Para preparar uno (MP4 liviano + portada):
   *   ffmpeg -i original.mp4 -c:v libx264 -preset slow -crf 24 -pix_fmt yuv420p -c:a aac -b:a 128k -movflags +faststart public/videos/<slug>.mp4
   *   ffmpeg -ss 2 -i public/videos/<slug>.mp4 -frames:v 1 -vf scale=1280:-2 public/videos/<slug>.jpg
   */
  video?: string;
  /** Imagen de portada del video (se ve antes de darle play). */
  videoPoster?: string;
  /**
   * Tarjetas de evidencia propias de la página. Si se declaran, reemplazan a las de
   * planificación y evaluación. Un PDF con href "" queda como espacio reservado.
   */
  evidencias?: Evidencia[];
};

export type Evidencia =
  | { tipo: "pdf"; titulo: string; href: string }
  | { tipo: "enlace"; titulo: string; href: string; boton: string }
  | {
      tipo: "galeria";
      titulo: string;
      imagenes: { src: StaticImageData; alt: string }[];
    };

/**
 * Organizador gráfico de cada página (se muestra al final, antes de las referencias).
 * Para agregar uno: copia la imagen a content/img/, impórtala arriba y añádela aquí.
 * Si viene en PDF, conviértelo antes a PNG de ~3172 px de ancho, p. ej.:
 *   pdftoppm -png -singlefile -scale-to-x 3172 -scale-to-y -1 archivo.pdf content/img/organizador-<slug>
 */
export const organizadores: Record<string, StaticImageData | undefined> = {
  "lenguaje-verbal": organizadorLenguajeVerbal,
  "pensamiento-matematico": organizadorPensamientoMatematico,
  "lenguajes-artisticos": organizadorLenguajesArtisticos,
  "resuelve-problemas": organizadorResuelveProblemas,
  "actualizacion-profesional": organizadorActualizacionProfesional,
  "sello-identidad-profesional": organizadorSello,
  "juego-eje-articulador": organizadorJuego,
};

/**
 * PDFs de planificación y evaluación por página.
 * Para publicar uno: copia el archivo a /public/docs/<slug>/ y escribe aquí su ruta,
 * por ejemplo: planificacion: "/docs/lenguaje-verbal/planificacion.pdf".
 * Mientras la ruta esté vacía, la página muestra un espacio reservado.
 */
export const documentos: Record<string, Documentos> = {
  "lenguaje-verbal": {
    planificacion: "/docs/lenguaje-verbal/planificacion.pdf",
    // Versión anonimizada: los nombres de los niños y niñas se reemplazaron por un número.
    evaluacion: "/docs/lenguaje-verbal/evaluacion.pdf",
    video: "/videos/lenguaje-verbal.mp4",
    videoPoster: "/videos/lenguaje-verbal.jpg",
  },
  "pensamiento-matematico": {
    planificacion: "/docs/pensamiento-matematico/planificacion.pdf",
    evaluacion: null, // esta experiencia no tiene evaluación en PDF
    video: "/videos/pensamiento-matematico.mp4",
    videoPoster: "/videos/pensamiento-matematico.jpg",
  },
  "lenguajes-artisticos": {
    planificacion: "/docs/lenguajes-artisticos/planificacion.pdf",
    // Versión anonimizada: los nombres de los niños y niñas se reemplazaron por un número.
    evaluacion: "/docs/lenguajes-artisticos/evaluacion.pdf",
    video: "/videos/lenguajes-artisticos.mp4",
    videoPoster: "/videos/lenguajes-artisticos.jpg",
  },
  "juego-eje-articulador": {
    planificacion: "/docs/juego-eje-articulador/planificacion.pdf",
    evaluacion: null,
    video: "/videos/juego-eje-articulador.mp4",
    videoPoster: "/videos/juego-eje-articulador.jpg",
  },
  "actualizacion-profesional": {
    evidencias: [
      {
        tipo: "enlace",
        titulo: "Manual técnico Proyecto «Sonríe Conmigo»",
        href: "https://online.fliphtml5.com/bvlwn/Sonrie-Conmigo/",
        boton: "Abrir manual",
      },
      {
        tipo: "galeria",
        titulo: "Folleto de la charla",
        imagenes: [
          {
            src: folletoSonrie1,
            alt: "Folleto del Proyecto Sonríe Conmigo, cara exterior: diagnóstico, alcance clínico y códigos QR de la guía y del video.",
          },
          {
            src: folletoSonrie2,
            alt: "Folleto del Proyecto Sonríe Conmigo, cara interior: por qué cuidar la boca en el hospital, modelo en sala y resultados.",
          },
        ],
      },
      // Pendiente: copiar el PDF a /public/docs/actualizacion-profesional/estudio-complementario.pdf y escribir aquí la ruta.
      { tipo: "pdf", titulo: "Estudio complementario", href: "" },
    ],
  },
  "resuelve-problemas": {
    evidencias: [
      {
        tipo: "pdf",
        titulo: "Planificación",
        href: "/docs/resuelve-problemas/planificacion.pdf",
      },
      {
        tipo: "galeria",
        titulo: "Entrevistas a educadoras",
        imagenes: [
          {
            src: entrevistaEducadora1,
            alt: "«Por otro lado, las propias condiciones del equipo educativo representan una dificultad. El tiempo insuficiente para planificar, producto de jornadas sobrecargadas, limita la posibilidad de diseñar experiencias significativas con participación familiar. El tiempo para planificar es muy poco. Pero sabemos que hay que hacerlo» (C. L. Jardín Infantil República de la India).",
          },
          {
            src: entrevistaEducadora2,
            alt: "«Hacemos las actividades, pero no están escritas en la planificación. Es por falta de tiempo» (M. C. Jardín Infantil Poetas de Chile).",
          },
        ],
      },
    ],
  },
};
