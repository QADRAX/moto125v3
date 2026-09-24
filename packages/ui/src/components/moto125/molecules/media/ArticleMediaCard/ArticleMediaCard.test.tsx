import { describe, expect, it } from "vitest";
import { renderWithUi, screen } from '@/__test__/renderWithUi.js';
import { ArticleMediaCard } from "./ArticleMediaCard.js";
import { articlesCardGrid } from '@moto125/ui-fixtures/loaders.js';

describe("ArticleMediaCard", () => {
  it("renders article card from catalog item", () => {
    renderWithUi(<ArticleMediaCard article={articlesCardGrid[0]!} />);
    expect(screen.getByRole("link")).toBeInTheDocument();
  });
});
