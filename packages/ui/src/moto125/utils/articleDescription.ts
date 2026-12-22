import type {
  Article,
  ArticleContentBlock,
  TextContentBlock,
} from "@moto125/domain-types";
import {
  markdownToPlainText,
  unwrapMarkdownLinks,
} from "../../utils/markdownToPlainText.js";

type Options = { maxLength?: number };

/** Search results show about this many characters of a description. */
export const ARTICLE_DESCRIPTION_MAX_LENGTH = 160;

/** Shorter text is a fragment, not something that describes the article. */
const MIN_DESCRIPTION_LENGTH = 20;

function isTextBlock(b: ArticleContentBlock): b is TextContentBlock {
  return (
    b?.__component === "article-content.text-content" &&
    typeof (b as TextContentBlock).Text === "string"
  );
}

function truncateAtWord(input: string, max: number): string {
  const s = input.trim().replace(/\s+/g, " ");
  if (s.length <= max) return s;
  const cut = s.slice(0, max);
  const lastSpace = cut.lastIndexOf(" ");
  return (lastSpace > 60 ? cut.slice(0, lastSpace) : cut).trimEnd() + "…";
}

/**
 * The lead (entradilla) when the text opens in italics:
 * `*Probamos la **nueva** moto…*`. Bold runs inside it do not close it.
 */
function leadEmphasis(source: string): string | null {
  const s = source.trimStart();
  const html = /^(?:<p[^>]*>\s*)?<(em|i)\b[^>]*>([\s\S]*?)<\/\1>/i.exec(s);
  if (html) return html[2]!;

  const mark = s[0];
  if ((mark !== "*" && mark !== "_") || s[1] === mark) return null;

  let bold = false;
  for (let i = 1; i < s.length; ) {
    if (s[i] === "\n" && s[i + 1] === "\n") return null;
    if (s[i] !== mark) {
      i += 1;
      continue;
    }
    let run = 1;
    while (s[i + run] === mark) run += 1;
    if (run === 2) {
      bold = !bold;
      i += 2;
      continue;
    }
    // One mark closes the italics; three close a bold run and the italics.
    return s.slice(1, run >= 3 && bold ? i + 2 : i);
  }
  return null;
}

/** Photo captions follow their image in bold italics: `***Pie de foto***`. */
function dropCaptions(md: string): string {
  return md.replace(/(\*\*\*|___)[^*_\n]+?\1/g, " ");
}

/**
 * Fast description for metadata / JSON-LD — no remark/unified parse.
 * Prefer an italic lead at the very start, else the first paragraph.
 */
export function extractArticleDescriptionFromMarkdown(
  md: string,
  opts?: Options,
): string | null {
  if (!md || !md.trim()) return null;
  const max = opts?.maxLength ?? ARTICLE_DESCRIPTION_MAX_LENGTH;
  const source = unwrapMarkdownLinks(md);

  const lead = markdownToPlainText(leadEmphasis(source) ?? "");
  if (lead.length > MIN_DESCRIPTION_LENGTH) return truncateAtWord(lead, max);

  const firstPara = source
    .split(/\n{2,}/)
    .filter((chunk) => !/^\s*(?:#|\||-{3,})/.test(chunk))
    .map((chunk) => markdownToPlainText(dropCaptions(chunk)))
    .find((s) => s.length > MIN_DESCRIPTION_LENGTH);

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
