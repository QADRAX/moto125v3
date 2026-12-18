import type { Article, Company, Moto } from "@moto125/domain-types";
import {
  articlePublicationTime,
  companyMatchesArticle,
  isVisibleArticle,
  motoMatchesArticle,
} from "./articleLinks.js";

/** Half-life for per-article recency weight (years). */
export const POPULARITY_HALF_LIFE_YEARS = 1.5;

/** Look back this many calendar years for consistency. */
export const POPULARITY_CONSISTENCY_YEARS = 6;

/** Weight applied to distinct coverage years. */
export const POPULARITY_CONSISTENCY_WEIGHT = 1.5;

export type ArticlePopularityBreakdown = {
  score: number;
  recencyScore: number;
  consistencyYears: number;
};

export type CatalogPopularityIndex = {
  byCompanyId: Record<string, number>;
  byMotoDocumentId: Record<string, number>;
  byMoto125Id: Record<string, number>;
};

const MS_PER_YEAR = 365.25 * 24 * 60 * 60 * 1000;

/** Recency weight for one article: `0.5 ^ (ageYears / halfLife)`. */
export function articleRecencyWeight(
  article: Article,
  now: number = Date.now(),
  halfLifeYears: number = POPULARITY_HALF_LIFE_YEARS,
): number {
  const t = articlePublicationTime(article);
  if (!t) return 0;
  const ageYears = Math.max(0, (now - t) / MS_PER_YEAR);
  return Math.pow(0.5, ageYears / halfLifeYears);
}

/**
 * Popularity from a bag of articles: decay-weighted volume + historical consistency.
 * `score = Σ(w) + 1.5 × distinctYears(last 6 years)`.
 */
export function scoreArticlesPopularity(
  articles: readonly Article[] | null | undefined,
  now: number = Date.now(),
): ArticlePopularityBreakdown {
  const list = (articles ?? []).filter(isVisibleArticle);
  let recencyScore = 0;
  const years = new Set<number>();
  const nowYear = new Date(now).getUTCFullYear();
  const minYear = nowYear - (POPULARITY_CONSISTENCY_YEARS - 1);

  for (const a of list) {
    recencyScore += articleRecencyWeight(a, now);
    const t = articlePublicationTime(a);
    if (!t) continue;
    const y = new Date(t).getUTCFullYear();
    if (y >= minYear && y <= nowYear) years.add(y);
  }

  const consistencyYears = years.size;
  return {
    recencyScore,
    consistencyYears,
    score: recencyScore + POPULARITY_CONSISTENCY_WEIGHT * consistencyYears,
  };
}

function articlesForCompany(
  all: readonly Article[],
  company: Pick<Company, "documentId" | "name" | "articles">,
): Article[] {
  const fromPool = all.filter(
    (a) =>
      isVisibleArticle(a) &&
      (a.relatedCompanies ?? []).some((c) => companyMatchesArticle(c, company)),
  );
  const embedded = (company.articles ?? []).filter(isVisibleArticle);
  const seen = new Set<string>();
  const out: Article[] = [];
  for (const a of [...fromPool, ...embedded]) {
    const key = a.documentId || String(a.id);
    if (!key || seen.has(key)) continue;
    seen.add(key);
    out.push(a);
  }
  return out;
}

function articlesForMoto(
  all: readonly Article[],
  moto: Pick<Moto, "documentId" | "moto125Id" | "articles">,
): Article[] {
  const fromPool = all.filter(
    (a) =>
      isVisibleArticle(a) &&
      (a.relatedMotos ?? []).some((m) => motoMatchesArticle(m, moto)),
  );
  const embedded = (moto.articles ?? []).filter(isVisibleArticle);
  const seen = new Set<string>();
  const out: Article[] = [];
  for (const a of [...fromPool, ...embedded]) {
    const key = a.documentId || String(a.id);
    if (!key || seen.has(key)) continue;
    seen.add(key);
    out.push(a);
  }
  return out;
}

/**
 * Precompute popularity scores for brands and motos from the article universe.
 * Prefer one call per page; pass Records across the server/client boundary.
 */
export function buildCatalogPopularityIndex(
  articles: readonly Article[] | null | undefined,
  opts?: {
    companies?: readonly Company[] | null;
    motos?: readonly Moto[] | null;
    now?: number;
  },
): CatalogPopularityIndex {
  const all = (articles ?? []).filter(isVisibleArticle);
  const now = opts?.now ?? Date.now();
  const byCompanyId: Record<string, number> = {};
  const byMotoDocumentId: Record<string, number> = {};
  const byMoto125Id: Record<string, number> = {};

  for (const company of opts?.companies ?? []) {
    if (!company?.documentId) continue;
    byCompanyId[company.documentId] = scoreArticlesPopularity(
      articlesForCompany(all, company),
      now,
    ).score;
  }

  for (const moto of opts?.motos ?? []) {
    if (!moto) continue;
    const score = scoreArticlesPopularity(
      articlesForMoto(all, moto),
      now,
    ).score;
    if (moto.documentId) byMotoDocumentId[moto.documentId] = score;
    if (moto.moto125Id) byMoto125Id[moto.moto125Id] = score;
  }

  return { byCompanyId, byMotoDocumentId, byMoto125Id };
}

/** Lookup moto popularity from an index (documentId or moto125Id). */
export function motoPopularityScore(
  index: CatalogPopularityIndex | null | undefined,
  moto: Pick<Moto, "documentId" | "moto125Id">,
): number {
  if (!index) return 0;
  if (moto.documentId && index.byMotoDocumentId[moto.documentId] != null) {
    return index.byMotoDocumentId[moto.documentId]!;
  }
  if (moto.moto125Id && index.byMoto125Id[moto.moto125Id] != null) {
    return index.byMoto125Id[moto.moto125Id]!;
  }
  return 0;
}

/** Flat Record for filterMotos (documentId + moto125Id keys). */
export function flattenMotoPopularity(
  index: CatalogPopularityIndex,
): Record<string, number> {
  return { ...index.byMotoDocumentId, ...index.byMoto125Id };
}
