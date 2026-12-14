import type { StaticImageData } from "next/image";
import portadaActualizacion from "./img/portada-actualizacion-profesional.jpg";
import portadaInicio from "./img/portada-inicio.jpg";
import portadaJuego from "./img/portada-juego-eje-articulador.jpg";
import portadaLenguajeVerbal from "./img/portada-lenguaje-verbal.jpg";
import portadaLenguajesArtisticos from "./img/portada-lenguajes-artisticos.jpg";
import portadaPensamientoMatematico from "./img/portada-pensamiento-matematico.jpg";
import portadaResuelveProblemas from "./img/portada-resuelve-problemas.jpg";
import portadaSello from "./img/portada-sello-identidad-profesional.jpg";
import selloCreatividadCercania1 from "./img/sello-creatividad-cercania-1.jpg";
import selloCreatividadCercania2 from "./img/sello-creatividad-cercania-2.jpg";
import selloIntuicion from "./img/sello-intuicion-intencionalidad.jpg";
import selloEticaEquipo1 from "./img/sello-etica-equipo-formacion-1.jpg";
import selloEticaEquipo2 from "./img/sello-etica-equipo-formacion-2.jpg";
import selloMirarHaciaAtras from "./img/sello-mirar-hacia-atras.jpg";
import juego1 from "./img/juego-1.jpg";
import juego2 from "./img/juego-2.jpg";
import juego3 from "./img/juego-3.jpg";
import juego4 from "./img/juego-4.jpg";
import juego5 from "./img/juego-5.jpg";
import juego6 from "./img/juego-6.jpg";
import juego7 from "./img/juego-7.jpg";
import juego8 from "./img/juego-8.jpg";
import lenguajeVerbal1 from "./img/lenguaje-verbal-1.jpg";
import lenguajeVerbal2 from "./img/lenguaje-verbal-2.jpg";
import lenguajeVerbal3 from "./img/lenguaje-verbal-3.jpg";
import lenguajeVerbal4 from "./img/lenguaje-verbal-4.jpg";
import lenguajeVerbal5 from "./img/lenguaje-verbal-5.jpg";
import lenguajeVerbal6 from "./img/lenguaje-verbal-6.jpg";
import lenguajeVerbal7 from "./img/lenguaje-verbal-7.jpg";
import lenguajeVerbal8 from "./img/lenguaje-verbal-8.jpg";
import pensamiento1 from "./img/pensamiento-1.jpg";
import pensamiento2 from "./img/pensamiento-2.jpg";
import pensamiento3 from "./img/pensamiento-3.jpg";
import pensamiento4 from "./img/pensamiento-4.jpg";
import pensamiento5 from "./img/pensamiento-5.jpg";
import pensamiento6 from "./img/pensamiento-6.jpg";
import artisticos1 from "./img/artisticos-1.jpg";
import artisticos2 from "./img/artisticos-2.jpg";
import artisticos3 from "./img/artisticos-3.jpg";
import artisticos4 from "./img/artisticos-4.jpg";
import artisticos5 from "./img/artisticos-5.jpg";
import artisticos6 from "./img/artisticos-6.jpg";
import actualizacion1 from "./img/actualizacion-1.jpg";
import actualizacion2 from "./img/actualizacion-2.jpg";
import actualizacion3 from "./img/actualizacion-3.jpg";
import actualizacion4 from "./img/actualizacion-4.jpg";
import actualizacion5 from "./img/actualizacion-5.jpg";
import actualizacion6 from "./img/actualizacion-6.jpg";
import resuelve1 from "./img/resuelve-1.jpg";
import resuelve2 from "./img/resuelve-2.jpg";
import resuelve3 from "./img/resuelve-3.jpg";
import resuelve4 from "./img/resuelve-4.jpg";
import resuelve5 from "./img/resuelve-5.jpg";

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
  // Portada (hero) de cada página: la misma foto de su tarjeta en el inicio.
  "actualizacion-profesional/portada.jpg": portadaActualizacion,
  "juego-eje-articulador/portada.jpg": portadaJuego,
  "lenguaje-verbal/portada.jpg": portadaLenguajeVerbal,
  "lenguajes-artisticos/portada.jpg": portadaLenguajesArtisticos,
  "pensamiento-matematico/portada.jpg": portadaPensamientoMatematico,
  "resuelve-problemas/portada.jpg": portadaResuelveProblemas,
  "sello-identidad-profesional/portada.jpg": portadaSello,
  // Resuelve problemas: fotos de la carpeta del Drive.
  "resuelve-problemas/fundamentacion.jpg": resuelve1,
  "resuelve-problemas/evidencia.jpg": resuelve2,
  "resuelve-problemas/analisis-critico-y-reflexion-profesional-1.jpg": resuelve3,
  "resuelve-problemas/analisis-critico-y-reflexion-profesional-2.jpg": resuelve4,
  "resuelve-problemas/proyeccion-y-reflexion-profesional.jpg": resuelve5,
  // Actualización profesional: fotos de la carpeta del Drive.
  "actualizacion-profesional/fundamentacion.jpg": actualizacion1,
  "actualizacion-profesional/evidencias.jpg": actualizacion2,
  "actualizacion-profesional/analisis-1.jpg": actualizacion3,
  "actualizacion-profesional/analisis-2.jpg": actualizacion4,
  "actualizacion-profesional/analisis-3.jpg": actualizacion5,
  "actualizacion-profesional/proyeccion-profesional.jpg": actualizacion6,
  // Lenguajes artísticos: fotos de la carpeta del Drive.
  "lenguajes-artisticos/fundamentacion.jpg": artisticos1,
  "lenguajes-artisticos/evidencias.jpg": artisticos2,
  "lenguajes-artisticos/analisis-critico-1.jpg": artisticos3,
  "lenguajes-artisticos/analisis-critico-2.jpg": artisticos4,
  "lenguajes-artisticos/proyeccion-1.jpg": artisticos5,
  "lenguajes-artisticos/proyeccion-2.jpg": artisticos6,
  // Pensamiento matemático: fotos de la carpeta del Drive.
  "pensamiento-matematico/fundamentacion.jpg": pensamiento1,
  "pensamiento-matematico/evidencia.jpg": pensamiento2,
  "pensamiento-matematico/analisis-critico-1.jpg": pensamiento3,
  "pensamiento-matematico/analisis-critico-2.jpg": pensamiento4,
  "pensamiento-matematico/analisis-critico-3.jpg": pensamiento5,
  "pensamiento-matematico/proyeccion.jpg": pensamiento6,
  // Lenguaje verbal: fotos de la carpeta del Drive.
  "lenguaje-verbal/fundamentacion.jpg": lenguajeVerbal1,
  "lenguaje-verbal/evidencia.jpg": lenguajeVerbal2,
  "lenguaje-verbal/analisis-1.jpg": lenguajeVerbal3,
  "lenguaje-verbal/analisis-2.jpg": lenguajeVerbal4,
  "lenguaje-verbal/analisis-3.jpg": lenguajeVerbal5,
  "lenguaje-verbal/analisis-4.jpg": lenguajeVerbal6,
  "lenguaje-verbal/proyeccion-y-reflexion-1.jpg": lenguajeVerbal7,
  "lenguaje-verbal/proyeccion-y-reflexion-2.jpg": lenguajeVerbal8,
  // Juego como eje articulador: una foto por espacio, en el orden de la página.
  "juego-eje-articulador/fundamentacion.jpg": juego1,
  "juego-eje-articulador/evidencia.jpg": juego2,
  "juego-eje-articulador/analisis-critico-1.jpg": juego3,
  "juego-eje-articulador/analisis-critico-2.jpg": juego4,
  "juego-eje-articulador/analisis-critico-3.jpg": juego5,
  "juego-eje-articulador/proyeccion-1.jpg": juego6,
  "juego-eje-articulador/proyeccion-2.jpg": juego7,
  "juego-eje-articulador/proyeccion-3.jpg": juego8,
  "sello-identidad-profesional/aprender-de-mis-propias-dificultades.jpg": selloCreatividadCercania1,
  "sello-identidad-profesional/mi-sello-profesional-y-los-principios-eticos-que-orientan-mi-actuar.jpg": selloCreatividadCercania2,
  "sello-identidad-profesional/la-transformacion-de-mi-mirada-y-mi-actuar-pedagogico.jpg": selloIntuicion,
  "sello-identidad-profesional/el-sello-que-dejo-en-mi-la-universidad-de-los-andes.jpg": selloEticaEquipo1,
  "sello-identidad-profesional/la-educadora-que-soy-y-la-que-quiero-llegar-a-ser.jpg": selloEticaEquipo2,
  "sello-identidad-profesional/el-origen-de-mi-vocacion-y-mi-concepcion-inicial-de-la-profesion.jpg": selloMirarHaciaAtras,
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
  "pensamiento-matematico/portada.jpg": "50% 90%",
  "sello-identidad-profesional/portada.jpg": "50% 30%",
  // Fotos verticales: en móvil (4:3) mantienen las caras a la vista.
  "sello-identidad-profesional/aprender-de-mis-propias-dificultades.jpg": "50% 40%",
  "sello-identidad-profesional/mi-sello-profesional-y-los-principios-eticos-que-orientan-mi-actuar.jpg": "50% 40%",
  // La niña con tutú está algo a la derecha; así el tutú no se corta en el marco vertical.
  "sello-identidad-profesional/el-origen-de-mi-vocacion-y-mi-concepcion-inicial-de-la-profesion.jpg": "66% 50%",
  // El grupo está algo a la izquierda de la foto.
  "sello-identidad-profesional/el-sello-que-dejo-en-mi-la-universidad-de-los-andes.jpg": "40% 50%",
};

/**
 * Fotos flotantes en el texto que se muestran horizontales (4:3) también en escritorio,
 * en vez del marco vertical por defecto, para no recortar a nadie.
 */
export const horizontalImages = new Set<string>([
  "sello-identidad-profesional/la-transformacion-de-mi-mirada-y-mi-actuar-pedagogico.jpg",
  "lenguaje-verbal/analisis-1.jpg",
  "lenguaje-verbal/analisis-3.jpg",
  "lenguaje-verbal/proyeccion-y-reflexion-2.jpg",
  "pensamiento-matematico/evidencia.jpg",
  "pensamiento-matematico/analisis-critico-1.jpg",
  "lenguajes-artisticos/proyeccion-1.jpg",
  "actualizacion-profesional/evidencias.jpg",
  "resuelve-problemas/analisis-critico-y-reflexion-profesional-1.jpg",
  "resuelve-problemas/proyeccion-y-reflexion-profesional.jpg",
]);
