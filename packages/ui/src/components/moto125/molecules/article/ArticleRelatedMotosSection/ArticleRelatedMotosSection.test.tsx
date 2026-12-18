import { describe, expect, it } from "vitest";
import { renderWithUi, screen } from "@/__test__/renderWithUi.js";
import { ArticleRelatedMotosSection } from "./ArticleRelatedMotosSection.js";
import { listMotos } from "@moto125/ui-fixtures/loaders.js";
import { esMessages } from "../../../../../messages/es.js";

describe("ArticleRelatedMotosSection", () => {
  it("renders section heading and moto links", () => {
    const motos = listMotos({ activeOnly: true }).slice(0, 2);
    expect(motos.length).toBeGreaterThan(0);

    renderWithUi(
      <ArticleRelatedMotosSection
        motos={motos}
        heading={esMessages.article.relatedMotos}
      />,
    );

    expect(
      screen.getByRole("heading", { name: esMessages.article.relatedMotos }),
    ).toBeInTheDocument();
    expect(screen.getAllByRole("link").length).toBeGreaterThan(0);
  });

  it("returns null when motos is empty", () => {
    const { container } = renderWithUi(
      <ArticleRelatedMotosSection
        motos={[]}
        heading={esMessages.article.relatedMotos}
      />,
    );
    expect(container).toBeEmptyDOMElement();
  });
});
