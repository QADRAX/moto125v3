import {
  HomeView,
  mapArticleToFeaturedItem,
  slugify,
} from "@moto125/ui";
import { pickLatestArticles } from "@/server/selectors";
import { getMirrorState } from "@/server/dataMirror";

export async function generateMetadata() {
  return {
    alternates: { canonical: "/" },
  };
}

export default async function Home() {
  const state = await getMirrorState();
  const featuredPool = pickLatestArticles(state, 4);
  if (!featuredPool.length) return null;

  const [hero, ...rest] = featuredPool;

  const categoryDefs = [
    ["PRUEBAS", "ÚLTIMAS PRUEBAS"],
    ["ACTUALIDAD", "ÚLTIMAS NOVEDADES"],
    ["INICIACIÓN", "ÚLTIMOS REPORTAJES"],
  ] as const;

  const categories = categoryDefs.map(([type, title]) => {
    const articles = pickLatestArticles(state, 10, type);
    return {
      title,
      moreHref: `/articulos/tipo/${slugify(type)}`,
      articles,
    };
  });

  return (
    <HomeView
      featured={{
        hero: mapArticleToFeaturedItem(hero),
        items: rest.map(mapArticleToFeaturedItem),
      }}
      categories={categories}
    />
  );
}
