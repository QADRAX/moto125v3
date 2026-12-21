import type { Article } from "@moto125/domain-types";
import { mapArticleToFeaturedItem } from "../moto125/mappers/mediaCardMappers";
import {
  listArticles,
  requireArticleBySlug,
} from "@moto125/ui-fixtures/loaders";
import { rankedMotos } from "@moto125/ui-fixtures/rankedMotos";
import { compareTypes } from "../utils/compare/catalog";
import { buildMotoRankings } from "../utils/compare/ranking";
import { slugify } from "../utils/slugify";
import type { HomeViewProps } from "../components/moto125/organisms/home/HomeView/HomeView.type";

/** Build HomeView props from mirror fixtures (stories + tests). */
export function buildHomeProps(
  heroSlug: string,
  sectionLimit: number,
): HomeViewProps {
  const pool = listArticles({ withCover: true });
  const hero = requireArticleBySlug(heroSlug);
  const rest = pool.filter((a: Article) => a.slug !== hero.slug);
  const categories = (
    [
      ["PRUEBAS", "Últimas pruebas"],
      ["ACTUALIDAD", "Actualidad"],
    ] as const
  ).map(([type, title]) => {
    const articles = listArticles({
      withCover: true,
      type,
      limit: sectionLimit,
    });
    return {
      title,
      moreHref: `/articulos/tipo/${slugify(type)}`,
      articles: articles.length > 0 ? articles : rest.slice(0, sectionLimit),
    };
  });

  return {
    featured: {
      hero: mapArticleToFeaturedItem(hero),
      items: rest.slice(0, 3).map(mapArticleToFeaturedItem),
    },
    categories,
    rankings: buildMotoRankings(rankedMotos),
    types: compareTypes(rankedMotos).map((type) => ({
      type,
      href: "#",
      count: rankedMotos.length,
      minPrice: 3000,
    })),
    brands: rankedMotos.map(({ brand }) => ({
      brand,
      slug: slugify(brand),
      count: 1,
    })),
  };
}
