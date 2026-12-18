import { describe, expect, it } from "vitest";
import { renderWithUi, screen } from "@/__test__/renderWithUi.js";
import { RelatedArticleRow } from "./RelatedArticleRow.js";
import { articleFeaturedHero } from "@moto125/ui-fixtures/loaders.js";
import { esMessages } from "../../../../../messages/es.js";

describe("RelatedArticleRow", () => {
  it("renders article title as a link", () => {
    renderWithUi(
      <RelatedArticleRow
        article={articleFeaturedHero}
        fallbackTitle={esMessages.related.articleFallback}
      />,
    );
    const title = articleFeaturedHero.title ?? esMessages.related.articleFallback;
    expect(screen.getByRole("link", { name: new RegExp(title, "i") })).toBeInTheDocument();
  });
});
