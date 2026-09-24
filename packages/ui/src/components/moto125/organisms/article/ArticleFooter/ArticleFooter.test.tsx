import { describe, expect, it } from "vitest";
import { renderWithUi, screen } from "../../../../../test/renderWithUi.js";
import { ArticleFooter } from "./ArticleFooter.js";
import { articleDetailFullData } from "../../../../../fixtures/loaders.js";

describe("ArticleFooter", () => {
  it("renders article tags", () => {
    renderWithUi(<ArticleFooter article={articleDetailFullData} />);
    expect(screen.getByText("enduro")).toBeInTheDocument();
  });
});
