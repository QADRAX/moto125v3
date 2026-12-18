import { describe, expect, it } from "vitest";
import { renderWithUi, screen } from "@/__test__/renderWithUi.js";
import { ArticleCategorySection } from "./ArticleCategorySection.js";
import { listArticles } from "@moto125/ui-fixtures/loaders.js";

describe("ArticleCategorySection", () => {
  it("renders section title and more link", () => {
    renderWithUi(
      <ArticleCategorySection
        title="ÚLTIMAS PRUEBAS"
        moreHref="/articulos/tipo/pruebas"
        articles={listArticles({ type: "PRUEBAS", limit: 4 })}
        moreLabel="Ver más"
      />,
    );
    expect(screen.getByText("ÚLTIMAS PRUEBAS")).toBeTruthy();
    expect(screen.getByRole("link", { name: /ver más/i })).toBeTruthy();
  });
});
