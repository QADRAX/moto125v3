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

  it("isolates inline images into a separate figure", () => {
    renderWithUi(
      <ArticleMarkdown source="Antes ![Alt foto](https://cdn.example/a.jpg) después" />,
    );
    expect(screen.getByRole("img", { name: "Alt foto" })).toBeInTheDocument();
    expect(screen.getByText("Antes")).toBeInTheDocument();
    expect(screen.getByText("después")).toBeInTheDocument();
  });
});
