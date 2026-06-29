export type TocItem = {
  id: string;
  text: string;
  level: 2 | 3;
};

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, "")
    .replace(/[\s_]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

type PtChild = { _type?: string; text?: string };
type PtBlock = { _type: string; style?: string; children?: PtChild[] };

export function extractToc(body: unknown): TocItem[] {
  if (!Array.isArray(body)) return [];
  const items: TocItem[] = [];

  for (const block of body as PtBlock[]) {
    if (
      block._type === "block" &&
      (block.style === "h2" || block.style === "h3")
    ) {
      const text = block.children?.map((c) => c.text ?? "").join("") ?? "";
      if (!text.trim()) continue;
      items.push({ id: slugify(text), text, level: block.style === "h2" ? 2 : 3 });
    }
  }

  return items;
}
