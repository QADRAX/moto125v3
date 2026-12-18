import { describe, expect, it } from "vitest";
import { renderWithUi, screen } from "@/__test__/renderWithUi.js";
import { ArticlesListView } from "./ArticlesListView.js";
import { listArticles } from "@moto125/ui-fixtures/loaders.js";

describe("ArticlesListView", () => {
  it("renders title and articles", () => {
    renderWithUi(
      <ArticlesListView
        title="Artículos"
        articles={listArticles({ withCover: true, limit: 4 })}
      />,
    );
    expect(
      screen.getByRole("heading", { level: 1, name: "Artículos" }),
    ).toBeTruthy();
    expect(screen.getAllByRole("link").length).toBeGreaterThan(0);
  });
});
