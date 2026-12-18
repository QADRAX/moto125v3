import { describe, expect, it } from "vitest";
import { renderWithUi, screen } from "@/__test__/renderWithUi.js";
import { HomeView } from "./HomeView.js";
import {
  articleFeaturedHero,
  listArticles,
} from "@moto125/ui-fixtures/loaders.js";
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
  });
});
