import { describe, expect, it, vi } from "vitest";
import userEvent from "@testing-library/user-event";
import { renderWithUi, screen } from "@/__test__/renderWithUi.js";
import { ArticlesListView } from "./ArticlesListView.js";
import { listArticles } from "@moto125/ui-fixtures/loaders.js";

describe("ArticlesListView", () => {
  it("renders title and articles", () => {
    renderWithUi(
      <ArticlesListView
        title="Artículos"
        articles={listArticles({ withCover: true, limit: 4 })}
      />,
    );
    expect(
      screen.getByRole("heading", { level: 1, name: "Artículos" }),
    ).toBeTruthy();
    expect(screen.getAllByRole("link").length).toBeGreaterThan(0);
  });

  it("switches to the list, with excerpts, and tells the host", async () => {
    const articles = listArticles({ withCover: true, limit: 2 });
    const onViewChange = vi.fn();
    renderWithUi(
      <ArticlesListView
        title="Artículos"
        articles={articles}
        excerpts={{ [articles[0]!.documentId]: "Primeras líneas" }}
        onViewChange={onViewChange}
      />,
    );
    expect(screen.queryByText("Primeras líneas")).toBeNull();
    await userEvent
      .setup()
      .click(screen.getByRole("button", { name: "Ver en lista" }));
    expect(onViewChange).toHaveBeenCalledWith("list");
    expect(screen.getByText("Primeras líneas")).toBeTruthy();
    expect(
      screen.getByRole("button", { name: "Ver en cuadrícula" }),
    ).toBeTruthy();
  });
});
