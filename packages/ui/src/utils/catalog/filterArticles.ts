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
  return (
    (md || "")
      .replace(/`{1,3}[^`]*`{1,3}/g, " ")
      .replace(/```[\s\S]*?```/g, " ")
      .replace(/\[([^\]]+)\]\(([^)]+)\)/g, "$1")
      .replace(/!\[([^\]]*)\]\(([^)]+)\)/g, "$1")
      .replace(/(^|\n)[#>\-\*\+]\s*/g, "\n")
      .replace(/[*_~]+/g, "")
      .replace(/<[^>]+>/g, " ")
      // Table cells and their `|---|` rule.
      .replace(/\s*\|(?:[\s:-]*\|)*\s*/g, ", ")
      .replace(/\s+/g, " ")
      .trim()
  );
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

type ArticleSearchText = { title: string; plain: string; body: string };

/**
 * Normalizing every article body takes most of a second on the full catalog and
 * blocks the server, so it runs once per article object, not once per request.
 * Entries are released when a cache refresh replaces the articles.
 */
const searchTextByArticle = new WeakMap<Article, ArticleSearchText>();

function articleSearchText(a: Article): ArticleSearchText {
  const cached = searchTextByArticle.get(a);
  if (cached) return cached;
  const plain = stripMd(articleBodyText(a));
  const text = {
    title: normalizeSearchText(a.title || a.slug || ""),
    plain,
    body: normalizeSearchText(plain),
  };
  searchTextByArticle.set(a, text);
  return text;
}

/** `nq` must already be normalized. */
function matchesText(a: Article, nq: string): boolean {
  if (!nq) return true;
  const { title, body } = articleSearchText(a);
  return title.includes(nq) || body.includes(nq);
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
  if (sort === "title" || sort === "title-asc") {
    return (a.title || a.slug || "").localeCompare(
      b.title || b.slug || "",
      "es",
      {
        sensitivity: "base",
      },
    );
  }
  if (sort === "title-desc") {
    return (b.title || b.slug || "").localeCompare(
      a.title || a.slug || "",
      "es",
      {
        sensitivity: "base",
      },
    );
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
  const nq = normalizeSearchText(query.q ?? "");

  const filtered = list.filter((a) => {
    if (!matchesText(a, nq)) return false;
    if (!matchesSlugList([a.articleType?.name], query.tipos)) {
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
    if (
      !matchesSlugList(
        (a.relatedMotos ?? []).map((m) => m?.motoType?.name),
        query.tiposMoto,
      )
    ) {
      return false;
    }
    if (
      !matchesSlugList(
        (a.relatedMotos ?? []).map((m) => m?.motoType?.motoClass?.name),
        query.clasesMoto,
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
    return true;
  });

  return filtered.slice().sort((a, b) => compareArticles(a, b, sort));
}

/**
 * Quick-search suggestions: same matches as {@link filterArticles}, with the
 * articles that name the query in their title first. An empty query returns
 * the latest articles.
 */
export function suggestArticles(
  articles: readonly Article[] | null | undefined,
  query: string,
  limit: number,
): { articles: Article[]; total: number } {
  const nq = normalizeSearchText(query);
  const matches = filterArticles(articles, { q: query });
  const inTitle = (a: Article) => articleSearchText(a).title.includes(nq);
  const ranked = nq
    ? [...matches.filter(inTitle), ...matches.filter((a) => !inTitle(a))]
    : matches;
  return { articles: ranked.slice(0, limit), total: matches.length };
}

/** Escaped HTML of `text` with the first query match wrapped in `<mark>`. */
export function highlightMatch(text: string, query: string): string {
  const nq = normalizeSearchText(query);
  const normalized = normalizeSearchText(text);
  const at = nq ? normalized.indexOf(nq) : -1;
  // Offsets only line up when normalizing kept the length.
  if (at < 0 || normalized.length !== text.length) return escapeHtml(text);
  const end = at + nq.length;
  return `${escapeHtml(text.slice(0, at))}<mark>${escapeHtml(text.slice(at, end))}</mark>${escapeHtml(text.slice(end))}`;
}

/** Build a short HTML snippet with optional `<mark>` around the query. */
export function makeArticleSnippet(
  article: Article,
  query: string,
  radius = 90,
): string {
  const { plain, body: nText } = articleSearchText(article);
  const title = article.title || article.slug || "";
  if (!plain) {
    const nq = normalizeSearchText(query);
    const nt = normalizeSearchText(title);
    if (nq && nt.includes(nq)) {
      return `<mark>${escapeHtml(title)}</mark>`;
    }
    return escapeHtml(title.slice(0, 160));
  }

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
