import { describe, expect, it } from "vitest";
import { renderWithUi, screen } from "@/__test__/renderWithUi.js";
import { RelatedArticlesCarousel } from "./RelatedArticlesCarousel.js";
import { articlesCardGrid } from "@moto125/ui-fixtures/loaders.js";
import { esMessages } from "../../../../../messages/es.js";

describe("RelatedArticlesCarousel", () => {
  it("renders related section when articles exist", () => {
    renderWithUi(
      <RelatedArticlesCarousel
        articles={articlesCardGrid.slice(0, 3)}
        title={esMessages.related.carouselTitle}
        moreLabel={esMessages.common.more}
        ariaLabel={esMessages.related.carouselAria}
      />,
    );
    expect(
      screen.getByRole("heading", { name: "te puede interesar" }),
    ).toBeInTheDocument();
  });
});
