import type { Article } from "@moto125/domain-types";

function toTime(value?: string | null): number {
  if (!value) return 0;
  const t = Date.parse(value);
  return Number.isNaN(t) ? 0 : t;
}

export function articleSortKey(a: Article): number {
  return (
    toTime(a.publicationDate) ||
    toTime(a.publishedAt ?? null) ||
    toTime(a.updatedAt) ||
    toTime(a.createdAt)
  );
}

export function sortRelatedArticles(articles: Article[]): Article[] {
  return articles
    .filter(Boolean)
    .slice()
    .sort((a, b) => articleSortKey(b) - articleSortKey(a));
}
