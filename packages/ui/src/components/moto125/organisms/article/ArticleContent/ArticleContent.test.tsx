import { describe, expect, it } from "vitest";
import { renderWithUi, screen } from "@/__test__/renderWithUi.js";
import { ArticleContent } from "./ArticleContent.js";

describe("ArticleContent", () => {
  it("renders markdown block", () => {
    renderWithUi(
      <ArticleContent
        blocks={[
          {
            id: 1,
            __component: "article-content.text-content",
            Text: "## Bloque test",
          },
        ]}
      />,
    );
    expect(
      screen.getByRole("heading", { name: "Bloque test" }),
    ).toBeInTheDocument();
  });
});
