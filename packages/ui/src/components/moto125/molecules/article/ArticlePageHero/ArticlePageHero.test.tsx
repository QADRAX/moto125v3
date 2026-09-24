import { describe, expect, it } from "vitest";
import { renderWithUi, screen } from '@/__test__/renderWithUi.js';
import { ArticlePageHero } from "./ArticlePageHero.js";
import { articleFeaturedHero } from '@moto125/ui-fixtures/loaders.js';

describe("ArticlePageHero", () => {
  it("renders article title", () => {
    renderWithUi(<ArticlePageHero article={articleFeaturedHero} />);
    expect(screen.getByRole("heading", { level: 1 })).toBeInTheDocument();
  });
});
