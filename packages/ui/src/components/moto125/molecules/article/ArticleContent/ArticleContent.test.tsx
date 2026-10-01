import { describe, expect, it } from "vitest";
import { renderWithUi, screen } from "@/__test__/renderWithUi.js";
import { ArticleContent } from "./ArticleContent.js";
import { esMessages } from "../../../../../messages/es.js";

const labels = {
  videoTitle: esMessages.article.videoTitle,
  videoEmbed: esMessages.article.videoEmbed,
  relatedMotos: esMessages.article.relatedMotos,
  relatedCompanies: esMessages.article.relatedCompanies,
};

describe("ArticleContent", () => {
  it("renders markdown block", () => {
    renderWithUi(
      <ArticleContent
        labels={labels}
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
