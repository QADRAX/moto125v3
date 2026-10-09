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

/**
 * Articles whose related motos share a moto class (`motoType.motoClass`).
 */
export function selectArticlesForMotoClass(
  all: readonly Article[] | null | undefined,
  motoClass: { documentId?: string | null; name?: string | null },
  opts?: SelectEntityArticlesOpts & { excludeArticleId?: number },
): Article[] {
  const classId = motoClass.documentId?.trim();
  const className = motoClass.name?.trim().toLowerCase();
  if (!classId && !className) return [];

  const fromPool = (all ?? []).filter((a) => {
    if (!isVisibleArticle(a)) return false;
    if (opts?.excludeArticleId != null && a.id === opts.excludeArticleId) {
      return false;
    }
    return (a.relatedMotos ?? []).some((m) => {
      const c = m.motoType?.motoClass;
      if (!c) return false;
      if (classId && c.documentId === classId) return true;
      if (className && (c.name ?? "").trim().toLowerCase() === className) {
        return true;
      }
      return false;
    });
  });
  const merged = sortArticlesByDateDesc(dedupeArticles(fromPool));
  const limit = opts?.limit;
  return limit != null ? merged.slice(0, Math.max(0, limit)) : merged;
}

/**
 * Articles whose related motos share a moto type.
 */
export function selectArticlesForMotoType(
  all: readonly Article[] | null | undefined,
  motoType: { documentId?: string | null; name?: string | null },
  opts?: SelectEntityArticlesOpts & { excludeArticleId?: number },
): Article[] {
  const typeId = motoType.documentId?.trim();
  const typeName = motoType.name?.trim().toLowerCase();
  if (!typeId && !typeName) return [];

  const fromPool = (all ?? []).filter((a) => {
    if (!isVisibleArticle(a)) return false;
    if (opts?.excludeArticleId != null && a.id === opts.excludeArticleId) {
      return false;
    }
    return (a.relatedMotos ?? []).some((m) => {
      const t = m.motoType;
      if (!t) return false;
      if (typeId && t.documentId === typeId) return true;
      const label = (t.name ?? t.fullName ?? "").trim().toLowerCase();
      if (typeName && label === typeName) return true;
      return false;
    });
  });
  const merged = sortArticlesByDateDesc(dedupeArticles(fromPool));
  const limit = opts?.limit;
  return limit != null ? merged.slice(0, Math.max(0, limit)) : merged;
}
