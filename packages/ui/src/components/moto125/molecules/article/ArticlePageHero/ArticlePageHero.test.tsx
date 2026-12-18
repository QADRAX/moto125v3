import { describe, expect, it } from "vitest";
import { renderWithUi, screen } from "@/__test__/renderWithUi.js";
import { ArticlePageHero } from "./ArticlePageHero.js";
import { articleFeaturedHero } from "@moto125/ui-fixtures/loaders.js";
import { esMessages } from "../../../../../messages/es.js";

const labels = {
  authorLabel: esMessages.article.authorLabel,
  photosLabel: esMessages.article.photosLabel,
  actionLabel: esMessages.article.actionLabel,
};

describe("ArticlePageHero", () => {
  it("renders article title", () => {
    renderWithUi(
      <ArticlePageHero article={articleFeaturedHero} labels={labels} />,
    );
    expect(screen.getByRole("heading", { level: 1 })).toBeInTheDocument();
  });

  it("does not render a YouTube link when the article has youtubeLink", () => {
    renderWithUi(
      <ArticlePageHero
        article={{
          ...articleFeaturedHero,
          youtubeLink: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
        }}
        labels={labels}
      />,
    );
    expect(screen.queryByRole("link", { name: /youtube/i })).toBeNull();
    expect(screen.queryByRole("button", { name: /youtube/i })).toBeNull();
  });

  it("renders dual mq meta layers for mobile and desktop", () => {
    const { container } = renderWithUi(
      <ArticlePageHero article={articleFeaturedHero} labels={labels} />,
    );
    expect(container.querySelector("[data-ui-mq-stack]")).toBeTruthy();
    expect(
      container.querySelector('[data-ui-mq-layer="until-md"]'),
    ).toBeTruthy();
    expect(
      container.querySelector('[data-ui-mq-layer="from-md"]'),
    ).toBeTruthy();
  });
});
