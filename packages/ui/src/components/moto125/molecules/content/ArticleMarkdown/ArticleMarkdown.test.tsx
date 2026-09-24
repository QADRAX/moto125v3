import { describe, expect, it } from "vitest";
import { renderWithUi, screen } from '@/__test__/renderWithUi.js';
import { ArticleMarkdown } from "./ArticleMarkdown.js";

describe("ArticleMarkdown", () => {
  it("renders heading from markdown", () => {
    renderWithUi(<ArticleMarkdown source="## Título artículo" />);
    expect(
      screen.getByRole("heading", { name: "Título artículo" }),
    ).toBeInTheDocument();
  });
});
