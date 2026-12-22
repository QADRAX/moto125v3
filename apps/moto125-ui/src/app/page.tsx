import { HomeView, mapArticleToFeaturedItem, slugify } from "@moto125/ui";
import { getHomeMotos } from "@/server/homeMotos";
import { pickLatestArticles } from "@/server/selectors";
import { getMirrorState } from "@/server/dataMirror";
import SiteJsonLd from "@/components/seo/SiteJsonLd";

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

  const config = state?.data?.config ?? null;
  // The home has no visible title of its own: name the page for crawlers and
  // screen readers without changing the design.
  const heading =
    config?.metaTitleDefault ??
    "Moto125.cc: motos y scooters de 125 cc para carnet B";

  return (
    <>
      <h1 className="sr-only">{heading}</h1>
      <SiteJsonLd config={config} />
      <HomeView
        {...await getHomeMotos(state)}
        featured={{
          hero: mapArticleToFeaturedItem(hero),
          items: rest.map(mapArticleToFeaturedItem),
        }}
        categories={categories}
      />
    </>
  );
}
