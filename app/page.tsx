import Link from "next/link";
import Hero from "@/components/Hero";
import Placeholder from "@/components/Placeholder";
import Reveal from "@/components/Reveal";
import { Chevron } from "@/components/PillButton";
import { GiantWord } from "@/components/Sections";
import { accentVar, byGroup, owner } from "@/content/site";

const container = "mx-auto w-full max-w-7xl px-5 md:px-8";

/** Pastilla visual (no enlace propio: la tarjeta completa es el enlace). */
function Pill({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-[0.9rem] font-medium tracking-tight transition-colors duration-300 ${
        light ? "bg-cream text-ink group-hover:bg-white" : "bg-ink text-cream group-hover:bg-ink/85"
      }`}
    >
      {children}
      <Chevron />
    </span>
  );
}

export default function Home() {
  const disciplinas = byGroup("disciplinas");
  const indicadores = byGroup("indicadores");
  const [sello] = byGroup("sello");

  return (
    <>
      {/* 1. Foto principal */}
      <Hero
        title="Portafolio profesional"
        image="inicio/portada.jpg"
        kicker={`${owner.name} · ${owner.career} · ${owner.university}`}
      />

      {/* 1b. Bienvenida */}
      <section id="bienvenida" className={`${container} pt-20 md:pt-28`}>
        <div className="grid gap-6 border-b border-ink/15 pb-16 md:grid-cols-12 md:items-end md:pb-20">
          <Reveal
            as="h2"
            className="display text-[length:var(--text-h2)] leading-[var(--text-h2--line-height)] tracking-[var(--text-h2--letter-spacing)] md:col-span-5"
          >
            Bienvenidos
          </Reveal>
          <Reveal as="p" delay={0.1} className="text-[length:var(--text-body)] text-ink-soft md:col-span-6 md:col-start-7">
            Te invito a recorrer mi portafolio profesional. Aquí reúno las evidencias de mi formación como educadora de
            párvulos: las experiencias que diseñé, lo que aprendí de cada una y la educadora que hoy quiero ser.
          </Reveal>
        </div>
      </section>

      {/* 2. Disciplinas */}
      <section id="disciplinas" className="pb-28 pt-24 md:pb-40 md:pt-36">
        <GiantWord>Disciplinas</GiantWord>
        <Reveal as="p" className={`${container} mt-8 max-w-3xl text-center text-[length:var(--text-lead)] leading-[var(--text-lead--line-height)] text-ink-soft`}>
          Diseña, implementa y evalúa procesos de aprendizaje acordes al contexto y a los procesos de desarrollo de aprendizaje de los estudiantes.
        </Reveal>
        <div className={`${container} mt-14 grid gap-6 md:mt-20 md:grid-cols-3`}>
          {disciplinas.map((n, i) => (
            <Reveal key={n.slug} delay={i * 0.08} className="flex">
              <Link
                href={`/${n.slug}`}
                className="group flex flex-1 flex-col gap-6 rounded-[var(--radius-card)] p-6 transition-transform duration-300 hover:-translate-y-1 md:p-7"
                style={{ background: accentVar[n.homeAccent ?? n.accent] }}
              >
                <span className="text-sm font-medium text-ink-soft">0{i + 1}</span>
                <h3 className="max-w-[12ch] text-[clamp(1.7rem,1.3rem+1.3vw,2.3rem)] leading-[1.12] tracking-[-0.015em]">
                  {n.label}
                </h3>
                <p className="text-[length:var(--text-body)] text-ink-soft">{n.blurb}</p>
                <div>
                  <Pill>Explorar</Pill>
                </div>
                <Placeholder
                  src={`inicio/${n.slug}.jpg`}
                  alt={n.label}
                  toneColor="white"
                  className="mt-auto aspect-[4/3] w-full"
                  sizes="(min-width: 768px) 30vw, 100vw"
                />
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 3. Indicadores del perfil */}
      <section
        id="indicadores"
        className="relative -mt-8 rounded-t-[var(--radius-section)] pb-28 pt-24 md:pb-40 md:pt-32"
        style={{ background: "var(--sage)" }}
      >
        <div className={container}>
          <div className="mb-12 grid gap-6 md:mb-16 md:grid-cols-12">
            <Reveal
              as="h2"
              className="text-[length:var(--text-h2)] leading-[var(--text-h2--line-height)] tracking-[var(--text-h2--letter-spacing)] md:col-span-6"
            >
              Indicadores del perfil de egreso
            </Reveal>
            <Reveal as="p" delay={0.1} className="text-[length:var(--text-body)] text-ink-soft md:col-span-5 md:col-start-8 md:pt-3">
              Tres evidencias que muestran cómo diseño experiencias de juego, me actualizo profesionalmente y resuelvo
              problemas de mi práctica pedagógica.
            </Reveal>
          </div>
          <ul className="border-t border-ink/20">
            {indicadores.map((n, i) => (
              <Reveal as="li" key={n.slug} delay={i * 0.06} className="border-b border-ink/20">
                <Link href={`/${n.slug}`} className="group grid items-center gap-6 py-8 md:grid-cols-12 md:py-10">
                  <Placeholder
                    src={`inicio/${n.slug}.jpg`}
                    alt={n.label}
                    toneColor="white"
                    className="aspect-[4/3] w-full md:col-span-3"
                    sizes="(min-width: 768px) 22vw, 100vw"
                  />
                  <div className="md:col-span-7 md:col-start-5">
                    <span className="mb-3 block text-sm font-medium text-ink-soft">0{i + 1}</span>
                    <h3 className="display text-[clamp(1.9rem,1.4rem+1.8vw,3rem)] leading-[1.12] tracking-tight text-balance">
                      {n.label}
                    </h3>
                    <p className="mt-3 max-w-xl text-[length:var(--text-body)] text-ink-soft">{n.blurb}</p>
                  </div>
                  <span className="hidden justify-self-end md:col-span-1 md:col-start-12 md:flex">
                    <span className="grid size-12 place-items-center rounded-full bg-ink text-cream transition-transform duration-300 group-hover:translate-x-1">
                      <Chevron />
                    </span>
                  </span>
                </Link>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* 4. Sello e identidad profesional */}
      <section
        id="sello"
        className="relative -mt-8 rounded-t-[var(--radius-section)] bg-lavender pb-32 pt-24 md:pb-44 md:pt-32"
      >
        <div className={`${container} grid gap-10 md:grid-cols-12`}>
          <Reveal className="md:col-span-6">
            <p className="mb-5 flex items-center gap-2 text-sm font-medium tracking-tight text-ink-soft">
              <span className="size-1.5 rounded-full bg-ink" />
              Para cerrar
            </p>
            <h2 className="text-[length:var(--text-h2)] leading-[var(--text-h2--line-height)] tracking-[var(--text-h2--letter-spacing)] text-balance">
              {sello.label}
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="space-y-5 text-[length:var(--text-body)] text-ink-soft md:col-span-5 md:col-start-8 md:pt-10">
            <p>
              Soy una educadora creativa y cercana. Disfruto crear experiencias distintas y darle vueltas a una idea hasta
              encontrar cómo llevarla a cabo, pero hoy pongo esa creatividad al servicio de una intención pedagógica clara.
            </p>
            <p>
              Me importa conocer a cada niño y niña, sus historias, lo que les gusta y lo que necesitan, para que se sientan
              seguros de participar, expresarse y equivocarse. Quiero ser esa educadora a la que recuerden con cariño y con
              quien disfrutaron aprender.
            </p>
            <div className="pt-3">
              <Link href={`/${sello.slug}`} className="group inline-flex">
                <Pill>Leer reflexión</Pill>
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
