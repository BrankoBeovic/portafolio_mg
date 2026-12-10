import Placeholder from "./Placeholder";

type Props = {
  title: string;
  image: string;
  kicker?: string;
};

/** Hero a pantalla completa con título gigante abajo a la izquierda. */
export default function Hero({ title, image, kicker }: Props) {
  return (
    <section id="top" className="relative h-[100svh] min-h-[560px] w-full overflow-hidden bg-brown text-cream">
      <Placeholder src={image} alt="Imagen principal" tone="dark" priority className="absolute inset-0 h-full w-full" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-black/25" />

      <div className="absolute inset-x-0 bottom-0 px-5 pb-6 md:px-8">
        {kicker && <p className="mb-4 text-sm tracking-tight text-cream/80 md:text-base">{kicker}</p>}
        <h1 className="display max-w-[14ch] text-[length:var(--text-display)] leading-[var(--text-display--line-height)] tracking-[var(--text-display--letter-spacing)] text-balance">
          {title}
        </h1>
        <div className="mt-6 flex items-center justify-between border-t border-cream/30 pt-4 text-sm">
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden className="animate-bounce">
            <path d="M7 1v12M2 8l5 5 5-5" />
          </svg>
          <span className="text-cream/85">Desliza para explorar</span>
        </div>
      </div>
    </section>
  );
}
