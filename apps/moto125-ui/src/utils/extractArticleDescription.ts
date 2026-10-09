import type {
  Article,
  ArticleContentBlock,
  TextContentBlock,
} from "@moto125/api-client";

type Options = { maxLength?: number };

function isTextBlock(b: ArticleContentBlock): b is TextContentBlock {
  return (
    b?.__component === "article-content.text-content" &&
    typeof (b as TextContentBlock).Text === "string"
  );
}

function truncateAtWord(input: string, max = 170): string {
  const s = input.trim().replace(/\s+/g, " ");
  if (s.length <= max) return s;
  const cut = s.slice(0, max);
  const lastSpace = cut.lastIndexOf(" ");
  return (lastSpace > 60 ? cut.slice(0, lastSpace) : cut).trimEnd() + "…";
}

/**
 * Fast description for metadata / JSON-LD — no remark/unified parse.
 * Prefer first <em>…</em>, else first non-heading paragraph-ish chunk.
 */
export function extractArticleDescriptionFromMarkdown(
  md: string,
  opts?: Options,
): string | null {
  if (!md || !md.trim()) return null;
  const max = opts?.maxLength ?? 170;

  const em =
    md.match(/<em[^>]*>([\s\S]*?)<\/em>/i)?.[1]?.replace(/<[^>]+>/g, "").trim() ||
    md.match(/\*([^*\n]{12,}?)\*/)?.[1]?.trim() ||
    md.match(/_([^_\n]{12,}?)_/)?.[1]?.trim();
  if (em) return truncateAtWord(em, max);

  const firstPara = md
    .split(/\n{2,}/)
    .map((chunk) =>
      chunk
        .replace(/^#{1,6}\s+/gm, "")
        .replace(/!\[[^\]]*]\([^)]*\)/g, "")
        .replace(/\[[^\]]*]\([^)]*\)/g, "$1")
        .replace(/[*_`>#-]/g, "")
        .replace(/<[^>]+>/g, "")
        .trim(),
    )
    .find((s) => s.length > 20);

  return firstPara ? truncateAtWord(firstPara, max) : null;
}

export function computeArticleDescription(
  article: Article,
  opts?: Options,
): string | undefined {
  const mdBlocks = (article.content ?? [])
    .filter(isTextBlock)
    .map((b) => b.Text!.trim())
    .filter(Boolean);
  for (const md of mdBlocks) {
    const desc = extractArticleDescriptionFromMarkdown(md, opts);
    if (desc) return desc;
  }
  return article.authorText ?? undefined;
}
