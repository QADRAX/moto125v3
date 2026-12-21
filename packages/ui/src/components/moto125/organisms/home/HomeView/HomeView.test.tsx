import { describe, expect, it } from "vitest";
import { renderWithUi, screen } from "@/__test__/renderWithUi.js";
import { HomeView } from "./HomeView.js";
import {
  articleFeaturedHero,
  listArticles,
} from "@moto125/ui-fixtures/loaders.js";
import { compareTypes } from "@/utils/compare/catalog.js";
import { buildMotoRankings } from "@/utils/compare/ranking.js";
import { rankedMotos } from "@moto125/ui-fixtures/rankedMotos";
import { mapArticleToFeaturedItem } from "../../../../../moto125/mappers/mediaCardMappers.js";

describe("HomeView", () => {
  it("renders featured and category sections", () => {
    const pool = listArticles({ withCover: true, limit: 8 });
    const rest = pool.filter((a) => a.slug !== articleFeaturedHero.slug);
    renderWithUi(
      <HomeView
        featured={{
          hero: mapArticleToFeaturedItem(articleFeaturedHero),
          items: rest.slice(0, 3).map(mapArticleToFeaturedItem),
        }}
        categories={[
          {
            title: "ÚLTIMAS PRUEBAS",
            moreHref: "/articulos/tipo/pruebas",
            articles: listArticles({ type: "PRUEBAS", limit: 4 }),
          },
          {
            title: "ÚLTIMAS NOVEDADES",
            moreHref: "/articulos/tipo/actualidad",
            articles: listArticles({ type: "ACTUALIDAD", limit: 4 }),
          },
          {
            title: "ÚLTIMOS REPORTAJES",
            moreHref: "/articulos/tipo/iniciacion",
            articles: listArticles({ type: "INICIACIÓN", limit: 4 }),
          },
        ]}
      />,
    );
    expect(screen.getByLabelText("Destacados")).toBeTruthy();
    expect(screen.getByText("ÚLTIMAS PRUEBAS")).toBeTruthy();
    expect(screen.getByText("ÚLTIMAS NOVEDADES")).toBeTruthy();
    expect(screen.getByText("ÚLTIMOS REPORTAJES")).toBeTruthy();
    // Without data there is no empty block.
    expect(screen.queryByText(/^Top \d/)).toBeNull();
    expect(screen.queryByText("Marcas")).toBeNull();
  });

  it("goes from the news to the catalog, the tests and what they measured", () => {
    renderWithUi(
      <HomeView
        featured={{
          hero: mapArticleToFeaturedItem(articleFeaturedHero),
          items: [],
        }}
        categories={["PRUEBAS", "NOVEDADES"].map((title) => ({
          title,
          moreHref: "/articulos",
          articles: listArticles({ limit: 2 }),
        }))}
        rankings={buildMotoRankings(rankedMotos)}
        types={compareTypes(rankedMotos).map((type) => ({
          type,
          href: "/motos/moto/moto-deportiva",
          count: 6,
        }))}
        brands={[{ brand: "Sérac", href: "/marcas/serac", count: 4 }]}
      />,
    );
    const regions = screen
      .getAllByRole("region")
      .map((region) => region.getAttribute("aria-label"));
    expect(regions).toEqual([
      "Destacados",
      "Encuentra tu 125",
      "PRUEBAS",
      "Top 6 motos más rápidas",
      "NOVEDADES",
      "Marcas",
    ]);
  });
});
