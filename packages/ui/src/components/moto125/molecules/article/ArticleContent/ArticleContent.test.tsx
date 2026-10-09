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

  it("omits video and related sections when show flags are false", () => {
    renderWithUi(
      <ArticleContent
        labels={labels}
        showVideo={false}
        showRelated={false}
        youtubeLink="https://www.youtube.com/watch?v=dQw4w9WgXcQ"
        motos={
          [
            {
              id: 1,
              documentId: "m1",
              moto125Id: "1001",
              modelName: "Demo 125",
              fullName: "Demo 125",
              active: true,
              createdAt: "",
              updatedAt: "",
            },
          ] as never
        }
        companies={
          [
            {
              id: 1,
              documentId: "c1",
              name: "Marca Demo",
              active: true,
              createdAt: "",
              updatedAt: "",
            },
          ] as never
        }
        blocks={[
          {
            id: 1,
            __component: "article-content.text-content",
            Text: "## Solo body",
          },
        ]}
      />,
    );
    expect(screen.getByRole("heading", { name: "Solo body" })).toBeTruthy();
    expect(document.getElementById("article-video")).toBeNull();
    expect(document.getElementById("article-related-motos")).toBeNull();
    expect(document.getElementById("article-related-companies")).toBeNull();
  });
});
