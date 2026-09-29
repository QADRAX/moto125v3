import type { Article, Company, Moto } from "@moto125/domain-types";

export function articlePublicationTime(a: Article): number {
  const raw =
    a.publicationDate || a.publishedAt || a.createdAt || a.updatedAt || "";
  if (!raw) return 0;
  const t = Date.parse(raw);
  return Number.isNaN(t) ? 0 : t;
}

export function isVisibleArticle(
  a: Article | null | undefined,
): a is Article {
  return Boolean(a && a.visible !== false);
}

export function companyMatchesArticle(
  related: Company | null | undefined,
  company: Pick<Company, "documentId" | "name">,
): boolean {
  if (!related) return false;
  if (related.documentId && related.documentId === company.documentId) {
    return true;
  }
  const a = (related.name ?? "").trim().toLowerCase();
  const b = (company.name ?? "").trim().toLowerCase();
  return Boolean(a && b && a === b);
}

export function motoMatchesArticle(
  related: Moto | null | undefined,
  moto: Pick<Moto, "documentId" | "moto125Id">,
): boolean {
  if (!related) return false;
  if (related.documentId && related.documentId === moto.documentId) return true;
  if (related.moto125Id && related.moto125Id === moto.moto125Id) return true;
  return false;
}

export function dedupeArticles(articles: Article[]): Article[] {
  const seen = new Set<string>();
  const out: Article[] = [];
  for (const a of articles) {
    const key = a.documentId || String(a.id);
    if (!key || seen.has(key)) continue;
    seen.add(key);
    out.push(a);
  }
  return out;
}

export function sortArticlesByDateDesc(articles: Article[]): Article[] {
  return articles
    .slice()
    .sort((a, b) => articlePublicationTime(b) - articlePublicationTime(a));
}
