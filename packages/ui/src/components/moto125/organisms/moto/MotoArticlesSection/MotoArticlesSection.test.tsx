import { describe, expect, it } from "vitest";
import { renderWithUi, screen } from "@/__test__/renderWithUi.js";
import { listArticles } from "@moto125/ui-fixtures/loaders.js";
import { MotoArticlesSection } from "./MotoArticlesSection.js";

const articles = listArticles({ limit: 6 });
const props = { id: "articulos", allHref: "/articulos?moto=948" };

describe("MotoArticlesSection", () => {
  it("separates articles about the moto from mentions", () => {
    renderWithUi(
      <MotoArticlesSection
        {...props}
        about={articles.slice(0, 2)}
        mentions={articles.slice(2, 4)}
        total={4}
      />,
    );
    expect(
      screen.getByRole("heading", { level: 2, name: "Pruebas y noticias" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { level: 3, name: "También aparece en" }),
    ).toBeInTheDocument();
    expect(screen.queryByRole("link", { name: /Ver los/ })).toBeNull();
  });

  it("links to the rest when some are not on the page", () => {
    renderWithUi(
      <MotoArticlesSection
        {...props}
        about={[]}
        mentions={articles}
        total={30}
      />,
    );
    expect(
      screen.getByRole("heading", { level: 2, name: "También aparece en" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: "Ver los 30 artículos" }),
    ).toHaveAttribute("href", "/articulos?moto=948");
  });
});
