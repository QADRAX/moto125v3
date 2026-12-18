import { describe, expect, it, vi } from "vitest";
import {
  renderWithUi,
  screen,
  userEvent,
  waitFor,
} from "@/__test__/renderWithUi.js";
import { listArticles } from "@moto125/ui-fixtures/loaders.js";
import type { SearchArticlesFn } from "./ArticleSearchDialog.type.js";
import { ArticleSearchDialog } from "./ArticleSearchDialog.js";

describe("ArticleSearchDialog", () => {
  const articles = listArticles({ withCover: true, limit: 3 });

  function setup(searchArticles: SearchArticlesFn) {
    const onSearch = vi.fn();
    const onOpenChange = vi.fn();
    renderWithUi(
      <ArticleSearchDialog
        open
        onOpenChange={onOpenChange}
        onSearch={onSearch}
        searchArticles={searchArticles}
      />,
    );
    return { onSearch, onOpenChange };
  }

  it("starts with the latest articles and no view-all row", async () => {
    setup(async () => ({ articles, total: 50 }));
    expect(await screen.findAllByRole("option")).toHaveLength(3);
  });

  it("searches while typing and opens all results from the last row", async () => {
    const search = vi.fn(async () => ({ articles, total: 50 }));
    const { onSearch, onOpenChange } = setup(search);
    await userEvent.type(screen.getByRole("combobox"), "honda");
    await waitFor(() => expect(screen.getAllByRole("option")).toHaveLength(4));
    expect(search).toHaveBeenLastCalledWith("honda", expect.anything());
    await userEvent.keyboard("{ArrowUp}{Enter}");
    expect(onSearch).toHaveBeenCalledWith("honda");
    expect(onOpenChange).toHaveBeenCalledWith(false);
  });

  it("shows the empty state", async () => {
    setup(async (q) =>
      q ? { articles: [], total: 0 } : { articles, total: 3 },
    );
    await userEvent.type(screen.getByRole("combobox"), "zzz");
    expect(
      (await screen.findAllByText(/No hay resultados/)).length,
    ).toBeGreaterThan(0);
  });

  it("shows the error and retries", async () => {
    const search = vi
      .fn<SearchArticlesFn>()
      .mockRejectedValueOnce(new Error("down"))
      .mockResolvedValue({ articles, total: 3 });
    setup(search);
    await screen.findByRole("alert");
    await userEvent.click(screen.getByRole("button", { name: /Reintentar/ }));
    expect(await screen.findAllByRole("option")).toHaveLength(3);
  });
});
