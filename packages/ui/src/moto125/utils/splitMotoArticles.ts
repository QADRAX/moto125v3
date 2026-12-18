import type { Article, Moto } from "@moto125/domain-types";
import { normalizeSearchText } from "../../utils/catalog/normalize.js";

export type MotoArticles = {
  /** Articles whose title names the moto: tests first, then comparisons. */
  about: Article[];
  /** Articles that only mention it (sales charts, news round-ups…). */
  mentions: Article[];
};

const compact = (text: string) =>
  normalizeSearchText(text).replace(/[^a-z0-9]/g, "");

/** Words of a text without the "125" every model and title carries. */
const words = (text: string) =>
  normalizeSearchText(text)
    .replace(/125/g, "")
    .split(/[^a-z0-9]+/)
    .filter(Boolean);

function namesModel(title: string, model: string): boolean {
  const full = compact(model);
  if (full.length > 3 && compact(title).includes(full)) return true;
  const modelWords = words(model);
  const titleWords = new Set(words(title));
  // Short names ("SH") are too ambiguous to match on their own.
  return (
    modelWords.join("").length >= 3 &&
    modelWords.every((word) => titleWords.has(word))
  );
}

function typeRank(article: Article): number {
  const type = normalizeSearchText(article.articleType?.name ?? "");
  if (type.startsWith("prueba")) return 0;
  if (type.startsWith("comparativa")) return 1;
  return 2;
}

/**
 * Tell the articles about a moto from those that merely mention it. Keeps the
 * incoming order (newest first) inside each group.
 */
export function splitMotoArticles(
  articles: readonly Article[],
  moto: Pick<Moto, "modelName">,
): MotoArticles {
  const about: Article[] = [];
  const mentions: Article[] = [];
  for (const article of articles) {
    const isAbout = namesModel(article.title ?? "", moto.modelName ?? "");
    (isAbout ? about : mentions).push(article);
  }
  about.sort((a, b) => typeRank(a) - typeRank(b));
  return { about, mentions };
}
