import { describe, expect, it } from "vitest";
import { renderWithUi, screen } from "../../../../../test/renderWithUi.js";
import { RelatedArticlesCarousel } from "./RelatedArticlesCarousel.js";
import { articlesCardGrid } from "../../../../../fixtures/loaders.js";

describe("RelatedArticlesCarousel", () => {
  it("renders related section when articles exist", () => {
    renderWithUi(
      <RelatedArticlesCarousel articles={articlesCardGrid.slice(0, 3)} />,
    );
    expect(
      screen.getByRole("heading", { name: "te puede interesar" }),
    ).toBeInTheDocument();
  });
});
