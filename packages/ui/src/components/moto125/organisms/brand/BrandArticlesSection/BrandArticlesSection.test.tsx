import { describe, expect, it } from "vitest";
import { renderWithUi, screen } from "@/__test__/renderWithUi.js";
import { listArticles } from "@moto125/ui-fixtures/loaders.js";
import { BrandArticlesSection } from "./BrandArticlesSection.js";

const props = {
  id: "articulos",
  brand: "Honda",
  allHref: "/articulos?marca=honda",
};

describe("BrandArticlesSection", () => {
  it("shows the latest few and links to the full listing", () => {
    renderWithUi(
      <BrandArticlesSection
        {...props}
        articles={listArticles({ limit: 8 })}
        total={158}
      />,
    );
    expect(
      screen.getByRole("heading", { level: 2, name: "Lo último sobre Honda" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: "Ver los 158 artículos" }),
    ).toHaveAttribute("href", "/articulos?marca=honda");
    expect(screen.getAllByRole("link")).toHaveLength(7);
  });

  it("omits the link when everything is already on the page", () => {
    renderWithUi(
      <BrandArticlesSection
        {...props}
        articles={listArticles({ limit: 2 })}
        total={2}
      />,
    );
    expect(screen.queryByRole("link", { name: /Ver los/ })).toBeNull();
  });
});
