import { describe, expect, it } from "vitest";
import { renderWithUi, screen } from "@/__test__/renderWithUi.js";
import { ArticleView } from "./ArticleView.js";
import { articleDetailFullData } from "@moto125/ui-fixtures/loaders.js";

describe("ArticleView", () => {
  it("renders article hero and body", () => {
    renderWithUi(
      <ArticleView article={articleDetailFullData} relatedArticles={[]} />,
    );
    expect(screen.getAllByRole("heading", { level: 1 }).length).toBeGreaterThan(
      0,
    );
  });
});
