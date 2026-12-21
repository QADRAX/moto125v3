import "server-only";
import type { Article, MotoClass } from "@moto125/domain-types";
import type { ContentCacheRootState } from "@moto125/content-cache-core";

type Articles = NonNullable<ContentCacheRootState["data"]["articles"]>;

const byArticles = new WeakMap<Articles, Article[]>();

/**
 * Articles whose motos know their class. Articles bring each moto's type but
 * not the type's class, which the type taxonomy has: filtering and counting
 * by class need it. Worked out once per mirror refresh.
 */
export function getArticlesWithClasses(
  state: ContentCacheRootState,
): Article[] {
  const articles = state.data.articles ?? [];
  const cached = byArticles.get(articles);
  if (cached) return cached;

  const classById = new Map<string, MotoClass>();
  const classByName = new Map<string, MotoClass>();
  for (const type of state.data.taxonomies?.motoTypes ?? []) {
    if (!type?.motoClass) continue;
    if (type.documentId) classById.set(type.documentId, type.motoClass);
    if (type.name) classByName.set(type.name.toLowerCase(), type.motoClass);
  }

  const result = articles.map((article) => {
    if (!article?.relatedMotos?.length) return article;
    return {
      ...article,
      relatedMotos: article.relatedMotos.map((moto) => {
        const type = moto?.motoType;
        if (!type || type.motoClass) return moto;
        const motoClass =
          (type.documentId && classById.get(type.documentId)) ||
          classByName.get((type.name ?? "").toLowerCase());
        return motoClass ? { ...moto, motoType: { ...type, motoClass } } : moto;
      }),
    };
  });
  byArticles.set(articles, result);
  return result;
}
