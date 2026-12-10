import type { Accent, Block } from "@/content/types";
import { accentVar } from "@/content/site";
import PillButton from "./PillButton";
import { Disclosure, TableTabs, YouTube, ZoomButton, ZoomImage } from "./Interactive";

const cardCycle: Accent[] = ["yellow", "sage", "coral", "lavender"];

/** Renderiza una lista de bloques de contenido con el estilo del sitio. */
export default function Blocks({ blocks, accentStart = 0 }: { blocks: Block[]; accentStart?: number }) {
  const out: React.ReactNode[] = [];
  let cardIndex = accentStart;
  let i = 0;
  while (i < blocks.length) {
    const b = blocks[i];
    // Agrupa botones consecutivos en una fila
    if (b.type === "button" || b.type === "zoom") {
      const group: Block[] = [];
      while (i < blocks.length && (blocks[i].type === "button" || blocks[i].type === "zoom")) group.push(blocks[i++]);
      out.push(
        <div key={`btns-${i}`} className="flex flex-wrap gap-3 pt-2">
          {group.map((g, k) => renderButton(g, k))}
        </div>,
      );
      continue;
    }
    if (b.type === "card") {
      out.push(<Card key={i} block={b} accent={cardCycle[cardIndex++ % cardCycle.length]} />);
    } else if (b.type === "columns") {
      out.push(
        <div key={i} className="grid gap-6 md:grid-cols-2">
          {b.cols.map((col, k) => (
            <div key={k} className="flex flex-col gap-6">
              {col.map((cb, j) =>
                cb.type === "card" ? (
                  <Card key={j} block={cb} accent={cardCycle[cardIndex++ % cardCycle.length]} />
                ) : (
                  <Blocks key={j} blocks={[cb]} />
                ),
              )}
            </div>
          ))}
        </div>,
      );
    } else {
      out.push(<BlockView key={i} block={b} />);
    }
    i++;
  }
  return <>{out}</>;
}

function renderButton(b: Block, key: number) {
  if (b.type === "zoom") return <ZoomButton key={key} src={b.src} alt={b.label} />;
  if (b.type === "button")
    return (
      <PillButton key={key} href={b.href} variant={b.variant === "outline" ? "outline" : "dark"}>
        {b.label}
      </PillButton>
    );
  return null;
}

function BlockView({ block: b }: { block: Block }) {
  switch (b.type) {
    case "p":
      return <p className={b.align === "right" ? "text-right" : undefined} dangerouslySetInnerHTML={{ __html: b.html }} />;
    case "h3":
      return (
        <h3 className="!mt-14 border-t border-line pt-8 text-[1.3rem] font-semibold leading-snug tracking-tight text-ink md:text-[1.45rem]">
          {b.text}
        </h3>
      );
    case "h4":
      return <h4 className="!mt-8 text-lg font-semibold text-ink">{b.text}</h4>;
    case "quote":
      return (
        <blockquote
          className="!my-10 text-[length:var(--text-lead)] leading-[var(--text-lead--line-height)] tracking-[var(--text-lead--letter-spacing)] text-ink"
          dangerouslySetInnerHTML={{ __html: `“${b.html}”` }}
        />
      );
    case "questions":
      return (
        <ul className="!my-8 border-t border-line">
          {b.items.map((q, k) => (
            <li key={k} className="flex items-start gap-4 border-b border-line py-4 text-ink">
              <span className="mt-1 text-sm text-ink-muted">{String(k + 1).padStart(2, "0")}</span>
              <span className="italic">{q}</span>
            </li>
          ))}
        </ul>
      );
    case "list": {
      const Tag = b.ordered ? "ol" : "ul";
      return (
        <Tag className={`space-y-2 pl-5 ${b.ordered ? "list-decimal" : "list-disc"}`}>
          {b.items.map((it, k) => (
            <li key={k} dangerouslySetInnerHTML={{ __html: it }} />
          ))}
        </Tag>
      );
    }
    case "ficha":
      return (
        <dl className="border-t border-line">
          {b.items.map((it, k) => (
            <div key={k} className="grid gap-1 border-b border-line py-5 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:gap-8">
              <dt className="font-semibold tracking-tight text-ink">{it.label}</dt>
              <dd dangerouslySetInnerHTML={{ __html: it.html }} />
            </div>
          ))}
        </dl>
      );
    case "tabs":
      return <TableTabs tabs={b.tabs} />;
    case "video":
      return <YouTube id={b.youtubeId} title={b.title} />;
    case "image":
      return <ZoomImage src={b.src} alt={b.alt} className="aspect-[4/3] rounded-xl" />;
    case "letter":
      return (
        <div className="prose-tqs">
          <Blocks blocks={b.blocks} />
        </div>
      );
    default:
      return null;
  }
}

/** Tarjeta de color (estilo "Pathways"). */
export function Card({ block, accent }: { block: Extract<Block, { type: "card" }>; accent: Accent }) {
  const toggle = block.blocks.find((x) => x.type === "toggle");
  const letter = block.blocks.find((x) => x.type === "letter");
  const rest = block.blocks.filter((x) => x !== toggle && x !== letter);

  let body: React.ReactNode;
  if (toggle && letter && letter.type === "letter" && toggle.type === "toggle") {
    const text = rest.filter((x) => x.type !== "button");
    const buttons = rest.filter((x) => x.type === "button");
    body = (
      <>
        <Blocks blocks={text} />
        <Disclosure label={toggle.label} actions={buttons.map((x, k) => renderButton(x, k))}>
          <div className="prose-tqs">
            <Blocks blocks={letter.blocks} />
          </div>
        </Disclosure>
      </>
    );
  } else {
    body = <Blocks blocks={rest} />;
  }

  return (
    <article
      className="flex flex-col gap-5 rounded-[var(--radius-card)] p-6 md:p-8"
      style={{ background: accentVar[accent] }}
    >
      {block.title && (
        <h3 className="max-w-[18ch] text-[clamp(1.6rem,1.3rem+1vw,2.1rem)] leading-[1.12] tracking-[-0.015em] text-ink">
          {block.title}
        </h3>
      )}
      <div className="prose-tqs flex flex-col gap-5 [&>*+*]:!mt-0">{body}</div>
    </article>
  );
}
