import type { Article, ArticleContentBlock } from "@moto125/domain-types";
import type { ArticleCatalogQuery, ArticleCatalogSort } from "./types.js";
import { catalogSlug, normalizeSearchText } from "./normalize.js";

function isTextBlock(
  b: ArticleContentBlock,
): b is Extract<
  ArticleContentBlock,
  { __component: "article-content.text-content" }
> {
  return (
    b?.__component === "article-content.text-content" &&
    typeof (b as { Text?: unknown }).Text === "string"
  );
}

function stripMd(md: string): string {
  return (md || "")
    .replace(/`{1,3}[^`]*`{1,3}/g, " ")
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, "$1")
    .replace(/!\[([^\]]*)\]\(([^)]+)\)/g, "$1")
    .replace(/(^|\n)[#>\-\*\+]\s*/g, "\n")
    .replace(/[*_~]+/g, "")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function articleBodyText(a: Article): string {
  return (a.content ?? [])
    .filter(isTextBlock)
    .map((b) => (b as { Text: string }).Text)
    .filter(Boolean)
    .join("\n\n");
}

function getPublicationTime(a: Article): number {
  const iso = a.publicationDate || a.publishedAt || a.createdAt;
  const t = iso ? new Date(iso).getTime() : 0;
  return Number.isFinite(t) ? t : 0;
}

function matchesText(a: Article, q: string): boolean {
  const nq = normalizeSearchText(q);
  if (!nq) return true;
  const title = normalizeSearchText(a.title || a.slug || "");
  if (title.includes(nq)) return true;
  const body = normalizeSearchText(stripMd(articleBodyText(a)));
  return body.includes(nq);
}

function matchesSlugList(
  values: Array<string | null | undefined>,
  allowed: string[] | undefined,
): boolean {
  if (!allowed?.length) return true;
  const slugs = values.map((v) => catalogSlug(v ?? "")).filter(Boolean);
  return allowed.some((a) => slugs.includes(a));
}

function compareArticles(
  a: Article,
  b: Article,
  sort: ArticleCatalogSort,
): number {
  if (sort === "title") {
    return (a.title || a.slug || "").localeCompare(b.title || b.slug || "", "es", {
      sensitivity: "base",
    });
  }
  if (sort === "date-asc") {
    return getPublicationTime(a) - getPublicationTime(b);
  }
  return getPublicationTime(b) - getPublicationTime(a);
}

/** Filter + sort articles. Hidden articles (`visible === false`) are always excluded. */
export function filterArticles(
  articles: readonly Article[] | null | undefined,
  query: ArticleCatalogQuery,
): Article[] {
  const list = (articles ?? []).filter((a) => a && a.visible !== false);
  const sort = query.sort ?? "date-desc";

  const filtered = list.filter((a) => {
    if (!matchesText(a, query.q ?? "")) return false;
    if (
      !matchesSlugList(
        [a.articleType?.name],
        query.tipos,
      )
    ) {
      return false;
    }
    if (
      !matchesSlugList(
        (a.relatedCompanies ?? []).map((c) => c?.name),
        query.marcas,
      )
    ) {
      return false;
    }
    if (query.motos?.length) {
      const ids = (a.relatedMotos ?? [])
        .map((m) => m?.moto125Id)
        .filter(Boolean) as string[];
      if (!query.motos.some((id) => ids.includes(id))) return false;
    }
    if (query.tags?.length) {
      const tags = (a.tags ?? [])
        .map((t) => normalizeSearchText(t?.Value ?? ""))
        .filter(Boolean);
      const want = query.tags.map(normalizeSearchText);
      if (!want.some((t) => tags.includes(t))) return false;
    }
    return true;
  });

  return filtered.slice().sort((a, b) => compareArticles(a, b, sort));
}

/** Build a short HTML snippet with optional `<mark>` around the query. */
export function makeArticleSnippet(
  article: Article,
  query: string,
  radius = 90,
): string {
  const plain = stripMd(articleBodyText(article));
  const title = article.title || article.slug || "";
  if (!plain) {
    const nq = normalizeSearchText(query);
    const nt = normalizeSearchText(title);
    if (nq && nt.includes(nq)) {
      return `<mark>${escapeHtml(title)}</mark>`;
    }
    return escapeHtml(title.slice(0, 160));
  }

  const nText = normalizeSearchText(plain);
  const nQuery = normalizeSearchText(query);
  const idx = nQuery ? nText.indexOf(nQuery) : -1;

  if (idx < 0) {
    const safe = escapeHtml(plain.slice(0, 160));
    return safe + (plain.length > 160 ? "…" : "");
  }

  const start = Math.max(0, idx - radius);
  const end = Math.min(plain.length, idx + nQuery.length + radius);
  const before = plain.slice(start, idx);
  const match = plain.slice(idx, idx + nQuery.length);
  const after = plain.slice(idx + nQuery.length, end);

  return `${start > 0 ? "…" : ""}${escapeHtml(before)}<mark>${escapeHtml(match)}</mark>${escapeHtml(after)}${end < plain.length ? "…" : ""}`;
}

function escapeHtml(s: string): string {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
