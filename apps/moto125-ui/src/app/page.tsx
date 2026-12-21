import { HomeView, mapArticleToFeaturedItem, slugify } from "@moto125/ui";
import { getHomeMotos } from "@/server/homeMotos";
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
    [
      "PRUEBAS",
      "Últimas pruebas",
      "Las probamos a fondo y medimos sus prestaciones.",
    ],
    [
      "ACTUALIDAD",
      "Actualidad",
      "Lanzamientos, salones y noticias del mundo 125.",
    ],
  ] as const;

  const categories = categoryDefs.map(([type, title, description]) => {
    const articles = pickLatestArticles(state, 10, type);
    return {
      title,
      description,
      moreHref: `/articulos/tipo/${slugify(type)}`,
      articles,
    };
  });

  return (
    <HomeView
      {...await getHomeMotos(state)}
      featured={{
        hero: mapArticleToFeaturedItem(hero),
        items: rest.map(mapArticleToFeaturedItem),
      }}
      categories={categories}
    />
  );
}
