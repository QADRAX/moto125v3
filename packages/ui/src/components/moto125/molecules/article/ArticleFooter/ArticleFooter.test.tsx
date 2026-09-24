import { describe, expect, it } from "vitest";
import { renderWithUi, screen } from '@/__test__/renderWithUi.js';
import { ArticleFooter } from "./ArticleFooter.js";
import { articleDetailFullData } from '@moto125/ui-fixtures/loaders.js';

describe("ArticleFooter", () => {
  it("renders article tags", () => {
    renderWithUi(<ArticleFooter article={articleDetailFullData} />);
    expect(screen.getByText("enduro")).toBeInTheDocument();
  });
});
