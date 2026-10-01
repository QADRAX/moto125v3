import type { Article } from "@moto125/domain-types";

export function formatArticleDate(
  iso: string | null | undefined,
  options: Intl.DateTimeFormatOptions = {
    day: "numeric",
    month: "short",
    year: "numeric",
  },
): string | null {
  if (!iso) return null;
  const t = Date.parse(iso);
  if (Number.isNaN(t)) return null;
  return new Intl.DateTimeFormat("es-ES", options).format(new Date(t));
}

export function articleTitle(article: Article, fallback: string): string {
  const title = article.title?.trim();
  return title ? title : fallback;
}
