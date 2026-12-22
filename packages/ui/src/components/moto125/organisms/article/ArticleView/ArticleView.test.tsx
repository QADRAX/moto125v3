import { describe, expect, it } from "vitest";
import {
  fireEvent,
  renderWithUi,
  screen,
  waitFor,
} from "@/__test__/renderWithUi.js";
import { ArticleView } from "./ArticleView.js";
import { articleDetailFullData } from "@moto125/ui-fixtures/loaders.js";
import { esMessages } from "../../../../../messages/es.js";

describe("ArticleView", () => {
  it("renders article hero and body", () => {
    renderWithUi(
      <ArticleView article={articleDetailFullData} relatedArticles={[]} />,
    );
    // The hero holds the page's only h1.
    expect(
      screen.getAllByRole("heading", { level: 1, name: articleDetailFullData.title }),
    ).toHaveLength(1);
  });

  it("shows the video at the end of the body and keeps the dock player closed until toggled", async () => {
    const article = {
      ...articleDetailFullData,
      youtubeLink: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
    };

    renderWithUi(
      <ArticleView
        article={article}
        relatedArticles={[]}
        watchDock={{
          youtubeLink: article.youtubeLink,
          youtubeTitle: article.title ?? article.slug,
          brands: [
            {
              key: "marca-dock",
              title: "Marca Dock",
              groups: [
                {
                  key: "brand",
                  label: "Marca Dock",
                  items: [
                    {
                      key: "f",
                      href: "/marcas/marca-dock",
                      label: "Ficha de la marca",
                    },
                    {
                      key: "a",
                      href: "/articulos?marca=marca-dock",
                      label: "Artículos de la marca",
                    },
                  ],
                },
                {
                  key: "moto",
                  label: "Moto Dock",
                  items: [
                    {
                      key: "mf",
                      href: "/moto/9999",
                      label: "Ficha de la moto",
                    },
                  ],
                },
              ],
            },
          ],
        }}
      />,
    );

    expect(document.getElementById("article-video")).toBeInTheDocument();
    expect(document.querySelector("[data-action-dock]")).toBeTruthy();
    expect(document.querySelector("[data-floating-media-player]")).toBeNull();
    expect(
      document.querySelectorAll("[data-article-dock-entity]").length,
    ).toBeGreaterThan(0);

    fireEvent.click(
      screen.getByRole("button", { name: esMessages.article.watchToggleVideo }),
    );
    await waitFor(() => {
      expect(
        document.querySelector("[data-floating-media-player]"),
      ).toBeTruthy();
    });
  });
});
