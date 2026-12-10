import type { Accent } from "./types";

export const owner = {
  name: "Martina Guerinoni",
  short: "Martina Guerinoni",
  career: "Educación de Párvulos",
  university: "Universidad de los Andes",
};

export type NavGroup = "disciplinas" | "indicadores" | "sello";

export type NavItem = {
  slug: string;
  /** Nombre corto (tarjetas y menú) */
  label: string;
  /** Texto corto para las tarjetas de la portada */
  blurb: string;
  accent: Accent;
  /** Color de la tarjeta en la portada, si difiere del de su página */
  homeAccent?: Accent;
  group: NavGroup;
};

/** Orden de la portada y del menú. Cada slug tiene su archivo en content/paginas/<slug>.md */
export const nav: NavItem[] = [
  {
    slug: "lenguaje-verbal",
    label: "Lenguaje Verbal",
    blurb: "Conciencia fonológica en juego: la misión para rescatar a Iván y el sonido inicial /i/.",
    accent: "yellow",
    group: "disciplinas",
  },
  {
    slug: "pensamiento-matematico",
    label: "Pensamiento Matemático",
    blurb: "Contar con sentido: cómo cambió mi manera de enseñar el conteo y el sentido numérico.",
    accent: "sage",
    homeAccent: "coral",
    group: "disciplinas",
  },
  {
    slug: "lenguajes-artisticos",
    label: "Lenguajes Artísticos",
    blurb: "Teatro de sombras: el cuerpo como medio para expresar emociones e ideas.",
    accent: "coral",
    homeAccent: "sage",
    group: "disciplinas",
  },
  {
    slug: "juego-eje-articulador",
    label: "Diseña experiencias de juego",
    blurb: "La Feria de Doña Sílaba: el juego como eje articulador del aprendizaje.",
    accent: "lavender",
    group: "indicadores",
  },
  {
    slug: "actualizacion-profesional",
    label: "Actualiza y profundiza el conocimiento",
    blurb: "Salud bucal en la primera infancia a partir del proyecto «Sonríe Conmigo».",
    accent: "yellow",
    group: "indicadores",
  },
  {
    slug: "resuelve-problemas",
    label: "Resuelve problemas de su práctica pedagógica",
    blurb: "Doce planificaciones para facilitar la participación de las familias.",
    accent: "sage",
    group: "indicadores",
  },
  {
    slug: "sello-identidad-profesional",
    label: "Sello e identidad profesional",
    blurb: "Creatividad y cercanía: la educadora que soy y la que quiero llegar a ser.",
    accent: "lavender",
    group: "sello",
  },
];

export const byGroup = (g: NavGroup) => nav.filter((n) => n.group === g);

export function getNav(slug: string) {
  return nav.find((n) => n.slug === slug);
}

export const accentVar: Record<Accent, string> = {
  yellow: "var(--yellow)",
  sage: "var(--sage)",
  coral: "var(--coral)",
  lavender: "var(--lavender)",
};
