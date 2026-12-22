import { describe, expect, it } from "vitest";
import { renderWithUi, screen } from "@/__test__/renderWithUi.js";
import { ArticleContent } from "./ArticleContent.js";
import { articleContentLabels } from "./ArticleContent.utils.js";
import { collectArticleOutlineItems } from "../../../molecules/article/ArticleOutlineMenu/ArticleOutlineMenu.utils.js";
import { esMessages } from "../../../../../messages/es.js";

const labels = articleContentLabels(esMessages);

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

  it("closes with the video, the moto and the brand, in that order", () => {
    renderWithUi(
      <ArticleContent
        labels={labels}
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
    expect(
      collectArticleOutlineItems(document.body).map((item) => item.label),
    ).toEqual(["Solo body", "Vídeo", "Ficha de la moto", "La marca"]);
  });

  it("leaves out a video link that is not from YouTube", () => {
    renderWithUi(
      <ArticleContent
        labels={labels}
        youtubeLink="https://example.com/video"
        blocks={[
          {
            id: 1,
            __component: "article-content.text-content",
            Text: "Texto",
          },
        ]}
      />,
    );
    expect(document.getElementById("article-video")).toBeNull();
  });
});
