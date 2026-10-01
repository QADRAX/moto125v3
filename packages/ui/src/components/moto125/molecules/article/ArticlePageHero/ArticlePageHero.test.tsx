import { describe, expect, it } from "vitest";
import { renderWithUi, screen } from "@/__test__/renderWithUi.js";
import { ArticlePageHero } from "./ArticlePageHero.js";
import { articleFeaturedHero } from "@moto125/ui-fixtures/loaders.js";
import { esMessages } from "../../../../../messages/es.js";

describe("ArticlePageHero", () => {
  it("renders article title", () => {
    renderWithUi(
      <ArticlePageHero
        article={articleFeaturedHero}
        labels={{
          authorLabel: esMessages.article.authorLabel,
          photosLabel: esMessages.article.photosLabel,
          actionLabel: esMessages.article.actionLabel,
        }}
      />,
    );
    expect(screen.getByRole("heading", { level: 1 })).toBeInTheDocument();
  });
});
