import { describe, expect, it } from "vitest";
import { renderWithUi, screen } from "@/__test__/renderWithUi.js";
import { SearchView } from "./SearchView.js";
import { listArticles } from "@moto125/ui-fixtures/loaders.js";

describe("SearchView", () => {
  it("renders form", () => {
    renderWithUi(
      <SearchView query="" results={[]} total={0} rangeStart={1} />,
    );
    expect(screen.getByRole("heading", { level: 1, name: "Buscar" })).toBeTruthy();
    expect(screen.getByRole("search")).toBeTruthy();
  });

  it("renders results", () => {
    const articles = listArticles({ withCover: true, limit: 3 });
    renderWithUi(
      <SearchView
        query="moto"
        results={articles.map((article) => ({ article }))}
        total={articles.length}
        rangeStart={1}
      />,
    );
    expect(screen.getByText(/Mostrando/)).toBeTruthy();
    expect(screen.getAllByRole("listitem").length).toBe(articles.length);
  });

  it("shows empty message", () => {
    renderWithUi(
      <SearchView query="zzzz" results={[]} total={0} rangeStart={1} />,
    );
    expect(screen.getByText(/No hay resultados/)).toBeTruthy();
  });
});
