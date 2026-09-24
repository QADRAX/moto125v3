import { describe, expect, it } from "vitest";
import { renderWithUi, screen } from "../../../../../test/renderWithUi.js";
import { ArticleMediaCard } from "./ArticleMediaCard.js";
import { articlesCardGrid } from "../../../../../fixtures/loaders.js";

describe("ArticleMediaCard", () => {
  it("renders article card from catalog item", () => {
    renderWithUi(<ArticleMediaCard article={articlesCardGrid[0]!} />);
    expect(screen.getByRole("link")).toBeInTheDocument();
  });
});
