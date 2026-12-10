export type Block =
  | { type: "p"; html: string; align?: "right" }
  | { type: "h3"; text: string }
  | { type: "h4"; text: string }
  | { type: "quote"; html: string }
  | { type: "questions"; items: string[] }
  | { type: "list"; ordered: boolean; items: string[] }
  | { type: "ficha"; items: { label: string; html: string }[] }
  | { type: "card"; title: string; blocks: Block[] }
  | { type: "columns"; cols: Block[][] }
  | { type: "letter"; blocks: Block[] }
  | { type: "tabs"; tabs: { label: string; rows: string[][] }[] }
  | { type: "video"; youtubeId: string; title: string }
  | { type: "image"; src: string; alt: string }
  | { type: "toggle"; label: string; target: string }
  | { type: "zoom"; label: string; src: string }
  | { type: "button"; label: string; href: string; variant: "primary" | "outline" };

export type Section = {
  eyebrow?: string;
  title: string;
  blocks: Block[];
};

export type Page = {
  slug: string;
  docTitle: string;
  title: string;
  heroImage: string;
  sections: Section[];
};

export type Accent = "yellow" | "sage" | "coral" | "lavender";
