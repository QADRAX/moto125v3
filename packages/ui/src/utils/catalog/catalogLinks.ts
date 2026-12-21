import type { Article } from "@moto125/domain-types";
import { catalogSlug } from "./normalize.js";

/** Article slug of the road test of each moto, by `moto125Id`. */
export type CatalogTests = Record<string, string>;

/** What catalog cards link to besides their own page. */
export type CatalogLinks = {
  tests: CatalogTests;
};

export const EMPTY_CATALOG_LINKS: CatalogLinks = { tests: {} };

const TEST_TYPE = "pruebas";

/** A test of ours: a "Pruebas" article, or one with measured performance. */
function isRoadTest(article: Article): boolean {
  return (
    catalogSlug(article.articleType?.name ?? "") === TEST_TYPE ||
    Boolean(
      article.content?.some(
        (block) => block.__component === "article-content.prestaciones",
      ),
    )
  );
}

const time = (article: Article) =>
  Date.parse(article.publicationDate ?? article.createdAt ?? "") || 0;

/**
 * The test of each moto we tested. A moto with several links to the one about
 * fewer motos, then the newest.
 */
export function buildCatalogLinks(
  articles: readonly Article[] | null | undefined,
): CatalogLinks {
  const chosen = new Map<string, Article>();
  for (const article of articles ?? []) {
    if (!article || article.visible === false) continue;
    if (!article.slug || !isRoadTest(article)) continue;
    const motos = article.relatedMotos ?? [];
    for (const moto of motos) {
      const id = moto?.moto125Id;
      if (!id) continue;
      const known = chosen.get(id);
      const fewer = known
        ? motos.length - (known.relatedMotos?.length ?? 0)
        : 0;
      if (!known || fewer < 0 || (fewer === 0 && time(article) > time(known))) {
        chosen.set(id, article);
      }
    }
  }
  const tests: CatalogTests = {};
  for (const [id, article] of chosen) tests[id] = article.slug!;
  return { tests };
}
