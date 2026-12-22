import { describe, expect, it } from "vitest";
import { renderWithUi, screen } from "@/__test__/renderWithUi.js";
import { ArticleRelatedMotosSection } from "./ArticleRelatedMotosSection.js";
import { listMotos } from "@moto125/ui-fixtures/loaders.js";
import { esMessages } from "../../../../../messages/es.js";
import { articleContentLabels } from "../../../organisms/article/ArticleContent/ArticleContent.utils.js";

const sheet = {
  sheetLabels: articleContentLabels(esMessages).motoSheet,
  Link: "a",
} as const;

describe("ArticleRelatedMotosSection", () => {
  it("renders section heading and moto links", () => {
    const motos = listMotos({ activeOnly: true }).slice(0, 2);
    expect(motos.length).toBeGreaterThan(0);

    renderWithUi(
      <ArticleRelatedMotosSection
        motos={motos}
        heading={esMessages.article.relatedMotos}
        {...sheet}
      />,
    );

    expect(
      screen.getByRole("heading", { name: esMessages.article.relatedMotos }),
    ).toBeInTheDocument();
    expect(screen.getAllByRole("link").length).toBeGreaterThan(0);
  });

  it("shows the full sheet of a single one", () => {
    renderWithUi(
      <ArticleRelatedMotosSection
        motos={listMotos({ activeOnly: true }).slice(0, 1)}
        heading="Ficha"
        {...sheet}
      />,
    );
    expect(
      screen.getByRole("link", {
        name: new RegExp(sheet.sheetLabels.ficha),
      }),
    ).toBeInTheDocument();
  });

  it("returns null when motos is empty", () => {
    const { container } = renderWithUi(
      <ArticleRelatedMotosSection
        motos={[]}
        {...sheet}
        heading={esMessages.article.relatedMotos}
      />,
    );
    expect(container).toBeEmptyDOMElement();
  });
});
