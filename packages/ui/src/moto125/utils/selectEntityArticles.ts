import type { Article, Company, Moto } from "@moto125/domain-types";
import {
  companyMatchesArticle,
  dedupeArticles,
  isVisibleArticle,
  motoMatchesArticle,
  sortArticlesByDateDesc,
} from "../../utils/catalog/articleLinks.js";

export type SelectEntityArticlesOpts = {
  /** Max articles to return (default unlimited after sort). */
  limit?: number;
  /** Extra articles already linked on the entity (e.g. `company.articles`). */
  embedded?: readonly Article[] | null;
};

/**
 * Articles linked to a brand via `relatedCompanies` and/or `company.articles`.
 */
export function selectArticlesForCompany(
  all: readonly Article[] | null | undefined,
  company: Pick<Company, "documentId" | "name">,
  opts?: SelectEntityArticlesOpts,
): Article[] {
  const fromPool = (all ?? []).filter(
    (a) =>
      isVisibleArticle(a) &&
      (a.relatedCompanies ?? []).some((c) => companyMatchesArticle(c, company)),
  );
  const fromEmbedded = (opts?.embedded ?? []).filter(isVisibleArticle);
  const merged = sortArticlesByDateDesc(
    dedupeArticles([...fromPool, ...fromEmbedded]),
  );
  const limit = opts?.limit;
  return limit != null ? merged.slice(0, Math.max(0, limit)) : merged;
}

/**
 * Articles linked to a moto via `relatedMotos` and/or `moto.articles`.
 */
export function selectArticlesForMoto(
  all: readonly Article[] | null | undefined,
  moto: Pick<Moto, "documentId" | "moto125Id">,
  opts?: SelectEntityArticlesOpts,
): Article[] {
  const fromPool = (all ?? []).filter(
    (a) =>
      isVisibleArticle(a) &&
      (a.relatedMotos ?? []).some((m) => motoMatchesArticle(m, moto)),
  );
  const fromEmbedded = (opts?.embedded ?? []).filter(isVisibleArticle);
  const merged = sortArticlesByDateDesc(
    dedupeArticles([...fromPool, ...fromEmbedded]),
  );
  const limit = opts?.limit;
  return limit != null ? merged.slice(0, Math.max(0, limit)) : merged;
}
