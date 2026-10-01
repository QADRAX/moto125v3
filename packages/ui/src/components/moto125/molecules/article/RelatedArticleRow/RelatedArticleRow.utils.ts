import type { Article } from "@moto125/domain-types";

export function formatRelatedArticleDate(
  iso: string | null | undefined,
): string | null {
  if (!iso) return null;
  const t = Date.parse(iso);
  if (Number.isNaN(t)) return null;
  return new Intl.DateTimeFormat("es-ES", { dateStyle: "long" }).format(
    new Date(t),
  );
}

export function relatedArticleHref(article: Article): string {
  return `/${article.slug}`;
}
