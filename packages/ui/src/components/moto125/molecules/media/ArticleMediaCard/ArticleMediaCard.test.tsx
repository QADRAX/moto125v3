import { describe, expect, it } from "vitest";
import { renderWithUi, screen } from "@/__test__/renderWithUi.js";
import { ArticleMediaCard } from "./ArticleMediaCard.js";
import { articlesCardGrid } from "@moto125/ui-fixtures/loaders.js";
import { mapArticleToMediaCardItem } from "../../../../../moto125/mappers/mediaCardMappers.js";

describe("ArticleMediaCard", () => {
  it("renders article card from catalog item", () => {
    renderWithUi(<ArticleMediaCard article={articlesCardGrid[0]!} />);
    expect(screen.getByRole("link")).toBeInTheDocument();
  });

  it("shows article type when present and title before date", () => {
    const article =
      articlesCardGrid.find((a) => a.articleType?.name) ?? articlesCardGrid[0]!;
    const mapped = mapArticleToMediaCardItem(article);
    const { container } = renderWithUi(
      <ArticleMediaCard article={article} />,
    );

    if (mapped.badgeLabel) {
      expect(screen.getByText(mapped.badgeLabel)).toBeInTheDocument();
    }
    if (mapped.meta && mapped.title) {
      const text = container.textContent ?? "";
      expect(text.indexOf(mapped.title)).toBeLessThan(
        text.indexOf(mapped.meta),
      );
    }
  });
});
