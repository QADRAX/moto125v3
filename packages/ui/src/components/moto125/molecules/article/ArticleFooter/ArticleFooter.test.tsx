import { describe, expect, it } from "vitest";
import { renderWithUi, screen } from "@/__test__/renderWithUi.js";
import { ArticleFooter } from "./ArticleFooter.js";
import { articleDetailFullData } from "@moto125/ui-fixtures/loaders.js";

describe("ArticleFooter", () => {
  it("renders article tags", () => {
    const tag = articleDetailFullData.tags?.[0]?.Value;
    expect(tag).toBeTruthy();
    renderWithUi(<ArticleFooter article={articleDetailFullData} />);
    expect(screen.getByText(tag!)).toBeInTheDocument();
  });
});
