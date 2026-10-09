import { describe, expect, it } from "vitest";
import {
  fireEvent,
  renderWithUi,
  screen,
  waitFor,
} from "@/__test__/renderWithUi.js";
import { ArticleWatchDock } from "./ArticleWatchDock.js";
import { esMessages } from "../../../../../messages/es.js";

const labels = {
  toggleVideo: esMessages.article.watchToggleVideo,
  closeVideo: esMessages.article.watchCloseVideo,
  dragVideo: esMessages.article.watchDragVideo,
  resizeVideo: esMessages.article.watchResizeVideo,
};

describe("ArticleWatchDock", () => {
  it("keeps the video closed until the YouTube control is clicked", async () => {
    renderWithUi(
      <ArticleWatchDock
        labels={labels}
        data={{
          youtubeLink: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
          youtubeTitle: "Demo",
          brands: [
            {
              key: "honda",
              title: "Honda",
              groups: [
                {
                  key: "brand-honda",
                  label: "Honda",
                  items: [
                    {
                      key: "ficha",
                      href: "/marcas/honda",
                      label: "Ficha de la marca",
                    },
                  ],
                },
              ],
            },
            {
              key: "yamaha",
              title: "Yamaha",
              groups: [
                {
                  key: "brand-yamaha",
                  label: "Yamaha",
                  items: [
                    {
                      key: "ficha-y",
                      href: "/marcas/yamaha",
                      label: "Ficha de la marca",
                    },
                  ],
                },
              ],
            },
          ],
        }}
      />,
    );
    expect(document.querySelector("[data-action-dock]")).toBeTruthy();
    expect(document.querySelector("[data-floating-media-player]")).toBeNull();
    expect(document.querySelectorAll("[data-article-dock-entity]").length).toBe(
      3,
    ); // YouTube mark + 2 brands

    fireEvent.click(screen.getByRole("button", { name: labels.toggleVideo }));
    await waitFor(() => {
      expect(
        document.querySelector("[data-floating-media-player]"),
      ).toBeTruthy();
    });

    fireEvent.click(screen.getByRole("button", { name: labels.toggleVideo }));
    expect(document.querySelector("[data-floating-media-player]")).toBeNull();
  });

  it("opens a brand menu upward with redirects", async () => {
    renderWithUi(
      <ArticleWatchDock
        labels={labels}
        data={{
          brands: [
            {
              key: "honda",
              title: "Honda",
              groups: [
                {
                  key: "brand-honda",
                  label: "Honda",
                  items: [
                    {
                      key: "ficha",
                      href: "/marcas/honda",
                      label: esMessages.article.watchBrandFicha,
                    },
                    {
                      key: "articles",
                      href: "/articulos?marca=honda",
                      label: esMessages.article.watchBrandArticles,
                    },
                  ],
                },
              ],
            },
          ],
        }}
      />,
    );
    fireEvent.click(screen.getByRole("button", { name: "Honda" }));
    await waitFor(() => {
      expect(
        screen.getByRole("link", {
          name: esMessages.article.watchBrandFicha,
        }),
      ).toBeTruthy();
      expect(
        screen.getByRole("link", {
          name: esMessages.article.watchBrandArticles,
        }),
      ).toHaveAttribute("href", "/articulos?marca=honda");
    });
    expect(document.querySelector('[data-menu-side="up"]')).toBeTruthy();
  });
});
