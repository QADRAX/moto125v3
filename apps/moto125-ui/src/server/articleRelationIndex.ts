import "server-only";

import type { Article } from "@moto125/api-client";
import { articlePublicationTime } from "@moto125/ui";

export type ArticleRelationIndex = {
  /** Visible articles newest-first (shared for related fallback). */
  recent: Article[];
  byCompanyId: Map<string, Article[]>;
  byCompanyName: Map<string, Article[]>;
  byClassId: Map<string, Article[]>;
  byClassName: Map<string, Article[]>;
  byTypeId: Map<string, Article[]>;
  byTypeName: Map<string, Article[]>;
  byTag: Map<string, Article[]>;
};

const indexCache = new WeakMap<readonly Article[], ArticleRelationIndex>();

function pushMap(map: Map<string, Article[]>, key: string | null | undefined, a: Article) {
  const k = key?.trim();
  if (!k) return;
  const list = map.get(k);
  if (list) list.push(a);
  else map.set(k, [a]);
}

function buildIndex(articles: readonly Article[]): ArticleRelationIndex {
  const recent: Article[] = [];
  const byCompanyId = new Map<string, Article[]>();
  const byCompanyName = new Map<string, Article[]>();
  const byClassId = new Map<string, Article[]>();
  const byClassName = new Map<string, Article[]>();
  const byTypeId = new Map<string, Article[]>();
  const byTypeName = new Map<string, Article[]>();
  const byTag = new Map<string, Article[]>();

  for (const a of articles) {
    if (a.visible === false) continue;
    recent.push(a);

    for (const c of a.relatedCompanies ?? []) {
      pushMap(byCompanyId, c.documentId, a);
      pushMap(byCompanyName, (c.name ?? "").toLowerCase(), a);
    }

    for (const m of a.relatedMotos ?? []) {
      const cls = m.motoType?.motoClass;
      pushMap(byClassId, cls?.documentId, a);
      pushMap(byClassName, (cls?.name ?? "").toLowerCase(), a);
      const t = m.motoType;
      pushMap(byTypeId, t?.documentId, a);
      pushMap(
        byTypeName,
        (t?.name ?? t?.fullName ?? "").toLowerCase(),
        a,
      );
    }

    for (const t of a.tags ?? []) {
      const v = (t.Value ?? "").trim().toLowerCase();
      if (v) pushMap(byTag, v, a);
    }
  }

  recent.sort(
    (a, b) => articlePublicationTime(b) - articlePublicationTime(a),
  );

  return {
    recent,
    byCompanyId,
    byCompanyName,
    byClassId,
    byClassName,
    byTypeId,
    byTypeName,
    byTag,
  };
}

/** Build once per mirror `articles` array identity. */
export function getArticleRelationIndex(
  articles: readonly Article[],
): ArticleRelationIndex {
  let index = indexCache.get(articles);
  if (!index) {
    index = buildIndex(articles);
    indexCache.set(articles, index);
  }
  return index;
}

function takeUnique(
  lists: Array<Article[] | undefined>,
  excludeId: number,
  limit: number,
): Article[] {
  const out: Article[] = [];
  const seen = new Set<number>();
  for (const list of lists) {
    if (!list) continue;
    for (const a of list) {
      if (a.id === excludeId || seen.has(a.id)) continue;
      seen.add(a.id);
      out.push(a);
      if (out.length >= limit) return out;
    }
  }
  return out;
}

export function selectRelatedFromIndex(
  index: ArticleRelationIndex,
  current: Article,
  minItems: number,
  maxItems: number,
): Article[] {
  const taggedLists: Article[][] = [];
  for (const t of current.tags ?? []) {
    const v = (t.Value ?? "").trim().toLowerCase();
    if (!v) continue;
    const list = index.byTag.get(v);
    if (list) taggedLists.push(list);
  }

  const tagged = takeUnique(taggedLists, current.id, maxItems);
  if (tagged.length >= minItems) return tagged.slice(0, maxItems);

  const out = [...tagged];
  const seen = new Set(out.map((a) => a.id));
  for (const a of index.recent) {
    if (a.id === current.id || seen.has(a.id)) continue;
    out.push(a);
    seen.add(a.id);
    if (out.length >= maxItems) break;
  }
  return out;
}

export function lookupCompanyArticles(
  index: ArticleRelationIndex,
  company: { documentId?: string; name?: string | null },
  excludeId: number,
  limit: number,
): Article[] {
  return takeUnique(
    [
      company.documentId
        ? index.byCompanyId.get(company.documentId)
        : undefined,
      company.name
        ? index.byCompanyName.get(company.name.trim().toLowerCase())
        : undefined,
    ],
    excludeId,
    limit,
  );
}

export function lookupClassArticles(
  index: ArticleRelationIndex,
  motoClass: { documentId?: string | null; name?: string | null },
  excludeId: number,
  limit: number,
): Article[] {
  return takeUnique(
    [
      motoClass.documentId
        ? index.byClassId.get(motoClass.documentId)
        : undefined,
      motoClass.name
        ? index.byClassName.get(motoClass.name.trim().toLowerCase())
        : undefined,
    ],
    excludeId,
    limit,
  );
}

export function lookupTypeArticles(
  index: ArticleRelationIndex,
  motoType: { documentId?: string | null; name?: string | null },
  excludeId: number,
  limit: number,
): Article[] {
  return takeUnique(
    [
      motoType.documentId
        ? index.byTypeId.get(motoType.documentId)
        : undefined,
      motoType.name
        ? index.byTypeName.get(motoType.name.trim().toLowerCase())
        : undefined,
    ],
    excludeId,
    limit,
  );
}
