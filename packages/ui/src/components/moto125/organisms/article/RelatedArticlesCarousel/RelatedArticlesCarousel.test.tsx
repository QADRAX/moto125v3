import { describe, expect, it } from "vitest";
import { renderWithUi, screen } from "@/__test__/renderWithUi.js";
import { RelatedArticlesCarousel } from "./RelatedArticlesCarousel.js";
import { articlesCardGrid } from "@moto125/ui-fixtures/loaders.js";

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
