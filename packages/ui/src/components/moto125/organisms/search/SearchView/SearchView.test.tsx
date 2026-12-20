import { describe, expect, it, vi } from "vitest";
import { renderWithUi, screen, userEvent } from "@/__test__/renderWithUi.js";
import { SearchView } from "./SearchView.js";
import { listArticles } from "@moto125/ui-fixtures/loaders.js";

describe("SearchView", () => {
  it("renders form", () => {
    renderWithUi(<SearchView query="" tab="articulos" />);
    expect(
      screen.getByRole("heading", { level: 1, name: "Buscar" }),
    ).toBeTruthy();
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
      />,
    );
    expect(screen.getByRole("status").textContent).toContain("3 artículos");
    for (const { title } of articles)
      expect(screen.getByRole("link", { name: title! })).toBeInTheDocument();
  });

  it("offers retry on error", async () => {
    const onRetry = vi.fn();
    renderWithUi(
      <SearchView
        query="moto"
        tab="articulos"
        status="error"
        onRetry={onRetry}
      />,
    );
    expect(screen.getByRole("alert")).toBeTruthy();
    await userEvent.click(screen.getByRole("button", { name: /Reintentar/ }));
    expect(onRetry).toHaveBeenCalledOnce();
  });

  it("lists active filters as removable chips", () => {
    const articles = listArticles({ limit: 1 });
    renderWithUi(
      <SearchView
        query="moto"
        tab="articulos"
        articleResults={articles.map((article) => ({ article }))}
        articleTotal={1}
        articleQuery={{ marcas: ["voge"] }}
        articleFacets={{
          tipos: [],
          marcas: [{ value: "voge", label: "Voge", count: 1 }],
          motos: [],
          tags: [],
          resultCount: 1,
        }}
      />,
    );
    expect(screen.getByRole("button", { name: /Voge/ })).toBeTruthy();
  });

  it("shows empty message", () => {
    renderWithUi(<SearchView query="zzzz" tab="articulos" articleTotal={0} />);
    expect(screen.getByText(/No hay resultados/)).toBeTruthy();
  });
});
