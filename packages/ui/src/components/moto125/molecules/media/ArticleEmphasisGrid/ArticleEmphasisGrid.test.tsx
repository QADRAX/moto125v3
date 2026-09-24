import { describe, expect, it } from "vitest";
import { renderWithUi, screen } from "@/__test__/renderWithUi.js";
import { ArticleEmphasisGrid } from "./ArticleEmphasisGrid.js";
import { listArticles } from "@moto125/ui-fixtures/loaders.js";

describe("ArticleEmphasisGrid", () => {
  it("renders article links", () => {
    const articles = listArticles({ withCover: true, limit: 4 });
    renderWithUi(<ArticleEmphasisGrid articles={articles} />);
    expect(screen.getAllByRole("link").length).toBeGreaterThan(0);
  });
});
