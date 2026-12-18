import { describe, expect, it, vi } from "vitest";
import { renderWithUi, screen } from "@/__test__/renderWithUi.js";
import { listArticles } from "@moto125/ui-fixtures/loaders.js";
import { SearchSuggestionOption } from "./SearchSuggestionOption.js";

describe("SearchSuggestionOption", () => {
  it("links to the article and highlights the query", async () => {
    const onSelect = vi.fn((e?: unknown) => e);
    const article = {
      ...listArticles({ withCover: true, limit: 1 })[0]!,
      title: "Prueba Voge 125",
      slug: "voge",
    };
    const { container } = renderWithUi(
      <div role="listbox" aria-label="Demo">
        <SearchSuggestionOption
          article={article}
          query="voge"
          id="o"
          active={false}
          onActivate={() => undefined}
          onSelect={() => onSelect()}
        />
      </div>,
    );
    expect(screen.getByRole("option")).toHaveAttribute("href", "/voge");
    expect(container.querySelector("mark")?.textContent).toBe("Voge");
  });
});
