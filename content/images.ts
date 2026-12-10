import type { StaticImageData } from "next/image";
import portadaActualizacion from "./img/portada-actualizacion-profesional.jpg";
import portadaInicio from "./img/portada-inicio.jpg";
import portadaJuego from "./img/portada-juego-eje-articulador.jpg";
import portadaLenguajeVerbal from "./img/portada-lenguaje-verbal.jpg";
import portadaLenguajesArtisticos from "./img/portada-lenguajes-artisticos.jpg";
import portadaPensamientoMatematico from "./img/portada-pensamiento-matematico.jpg";
import portadaResuelveProblemas from "./img/portada-resuelve-problemas.jpg";
import selloCreatividadCercania1 from "./img/sello-creatividad-cercania-1.jpg";
import selloCreatividadCercania2 from "./img/sello-creatividad-cercania-2.jpg";
import selloIntuicion from "./img/sello-intuicion-intencionalidad.jpg";
import selloEticaEquipo1 from "./img/sello-etica-equipo-formacion-1.jpg";
import selloEticaEquipo2 from "./img/sello-etica-equipo-formacion-2.jpg";
import selloMirarHaciaAtras from "./img/sello-mirar-hacia-atras.jpg";

/**
 * Mapa de imágenes. Las claves son las rutas del portafolio original
 * (p. ej. "01-fotos-identidad/foto-bienvenida.jpg").
 *
 * Mientras una clave no tenga valor se muestra un placeholder.
 * Para usar una imagen real: copia el archivo a content/img/, impórtalo arriba
 * y añádelo aquí, p. ej.:
 *   "01-fotos-identidad/foto-bienvenida.jpg": fotoBienvenida,
 */
export const images: Record<string, StaticImageData | string | undefined> = {
  "inicio/portada.jpg": portadaInicio,
  "inicio/actualizacion-profesional.jpg": portadaActualizacion,
  "inicio/juego-eje-articulador.jpg": portadaJuego,
  "inicio/lenguaje-verbal.jpg": portadaLenguajeVerbal,
  "inicio/lenguajes-artisticos.jpg": portadaLenguajesArtisticos,
  "inicio/pensamiento-matematico.jpg": portadaPensamientoMatematico,
  "inicio/resuelve-problemas.jpg": portadaResuelveProblemas,
  "sello-identidad-profesional/mi-sello-creatividad-y-cercania-1.jpg": selloCreatividadCercania1,
  "sello-identidad-profesional/mi-sello-creatividad-y-cercania-2.jpg": selloCreatividadCercania2,
  "sello-identidad-profesional/de-la-intuicion-a-la-intencionalidad.jpg": selloIntuicion,
  "sello-identidad-profesional/etica-equipo-y-formacion-1.jpg": selloEticaEquipo1,
  "sello-identidad-profesional/etica-equipo-y-formacion-2.jpg": selloEticaEquipo2,
  "sello-identidad-profesional/mirar-hacia-atras.jpg": selloMirarHaciaAtras,
};

export function resolveImage(key?: string): StaticImageData | string | undefined {
  if (!key) return undefined;
  return images[key];
}

/**
 * Encuadre (CSS object-position) para fotos cuyo punto de interés no está al centro.
 * Se aplica donde se muestre esa clave (portada a pantalla completa o tarjeta).
 */
export const imagePositions: Record<string, string> = {
  // Los bloques con números están abajo; el centro de la foto es el torso desenfocado.
  "inicio/pensamiento-matematico.jpg": "50% 90%",
  // Fotos verticales: en móvil (4:3) mantienen las caras a la vista.
  "sello-identidad-profesional/mi-sello-creatividad-y-cercania-1.jpg": "50% 40%",
  "sello-identidad-profesional/mi-sello-creatividad-y-cercania-2.jpg": "50% 40%",
  // La niña con tutú está algo a la derecha; así el tutú no se corta en el marco vertical.
  "sello-identidad-profesional/mirar-hacia-atras.jpg": "66% 50%",
  // El grupo está algo a la izquierda de la foto.
  "sello-identidad-profesional/etica-equipo-y-formacion-1.jpg": "40% 50%",
};

/**
 * Fotos flotantes en el texto que se muestran horizontales (4:3) también en escritorio,
 * en vez del marco vertical por defecto, para no recortar a nadie.
 */
export const horizontalImages = new Set<string>([
  "sello-identidad-profesional/de-la-intuicion-a-la-intencionalidad.jpg",
]);
