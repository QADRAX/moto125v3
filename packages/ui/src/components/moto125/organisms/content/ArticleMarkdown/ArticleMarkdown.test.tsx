import { describe, expect, it } from "vitest";
import { renderWithUi, screen } from "@/__test__/renderWithUi.js";
import { ArticleMarkdown } from "./ArticleMarkdown.js";

describe("ArticleMarkdown", () => {
  it("renders uppercase heading chrome without underline on autolink", () => {
    renderWithUi(<ArticleMarkdown source="## Título artículo" />);
    const heading = screen.getByRole("heading", { name: "Título artículo" });
    expect(heading.className).toMatch(/uppercase/);
    const link = heading.querySelector("a");
    expect(link).toBeTruthy();
    expect(link?.className).toMatch(/no-underline/);
  });

  it("isolates inline images into a separate figure", () => {
    renderWithUi(
      <ArticleMarkdown source="Antes ![Alt foto](https://cdn.example/a.jpg) después" />,
    );
    expect(screen.getByRole("img", { name: "Alt foto" })).toBeInTheDocument();
    expect(screen.getByText("Antes")).toBeInTheDocument();
    expect(screen.getByText("después")).toBeInTheDocument();
  });

  it("merges host component overrides", () => {
    renderWithUi(
      <ArticleMarkdown
        source="[Click](https://example.com)"
        components={{
          a: ({ children, href }) => (
            <a href={href} data-testid="tracked-link">
              {children}
            </a>
          ),
        }}
      />,
    );
    expect(screen.getByTestId("tracked-link")).toHaveAttribute(
      "href",
      "https://example.com",
    );
  });
});
