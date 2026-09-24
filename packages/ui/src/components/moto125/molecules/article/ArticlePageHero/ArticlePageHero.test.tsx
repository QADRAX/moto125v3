import { describe, expect, it } from "vitest";
import { renderWithUi, screen } from "../../../../../test/renderWithUi.js";
import { ArticlePageHero } from "./ArticlePageHero.js";
import { articleFeaturedHero } from "../../../../../fixtures/loaders.js";

describe("ArticlePageHero", () => {
  it("renders article title", () => {
    renderWithUi(<ArticlePageHero article={articleFeaturedHero} />);
    expect(screen.getByRole("heading", { level: 1 })).toBeInTheDocument();
  });
});
