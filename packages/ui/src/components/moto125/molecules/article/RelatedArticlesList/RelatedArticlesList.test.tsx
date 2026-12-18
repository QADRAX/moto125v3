import { describe, expect, it } from "vitest";
import { renderWithUi, screen, userEvent } from "@/__test__/renderWithUi.js";
import { RelatedArticlesList } from "./RelatedArticlesList.js";
import { articlesCardGrid } from "@moto125/ui-fixtures/loaders.js";
import { esMessages } from "../../../../../messages/es.js";

const labels = {
  title: esMessages.related.listTitle,
  fallbackTitle: esMessages.related.articleFallback,
  loadMore: esMessages.common.loadMore,
  loadMoreAria: esMessages.common.loadMoreAria,
};

describe("RelatedArticlesList", () => {
  it("renders section title and load-more when truncated", async () => {
    const articles = articlesCardGrid.slice(0, 6);
    expect(articles.length).toBeGreaterThan(2);

    renderWithUi(
      <RelatedArticlesList articles={articles} labels={labels} limit={2} batchSize={2} />,
    );

    expect(
      screen.getByRole("heading", { name: labels.title }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: labels.loadMoreAria }),
    ).toBeInTheDocument();

    await userEvent.click(
      screen.getByRole("button", { name: labels.loadMoreAria }),
    );
  });

  it("returns null when there are no articles", () => {
    const { container } = renderWithUi(
      <RelatedArticlesList articles={[]} labels={labels} />,
    );
    expect(container).toBeEmptyDOMElement();
  });
});
