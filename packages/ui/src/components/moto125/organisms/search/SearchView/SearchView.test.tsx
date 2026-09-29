import { describe, expect, it } from "vitest";
import { renderWithUi, screen } from "@/__test__/renderWithUi.js";
import { SearchView } from "./SearchView.js";
import { listArticles } from "@moto125/ui-fixtures/loaders.js";

describe("SearchView", () => {
  it("renders form", () => {
    renderWithUi(
      <SearchView query="" tab="articulos" />,
    );
    expect(screen.getByRole("heading", { level: 1, name: "Buscar" })).toBeTruthy();
    expect(screen.getByRole("search")).toBeTruthy();
  });

  it("renders results", () => {
    const articles = listArticles({ withCover: true, limit: 3 });
    renderWithUi(
      <SearchView
        query="moto"
        tab="articulos"
        articleResults={articles.map((article) => ({ article }))}
        articleTotal={articles.length}
        articleRangeStart={1}
      />,
    );
    expect(screen.getAllByText(/Mostrando/).length).toBeGreaterThan(0);
    expect(screen.getAllByRole("listitem").length).toBe(articles.length);
  });

  it("shows empty message", () => {
    renderWithUi(
      <SearchView query="zzzz" tab="articulos" articleTotal={0} />,
    );
    expect(screen.getByText(/No hay resultados/)).toBeTruthy();
  });
});
