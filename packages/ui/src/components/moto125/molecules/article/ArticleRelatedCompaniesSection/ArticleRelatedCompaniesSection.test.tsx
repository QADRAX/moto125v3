import { describe, expect, it } from "vitest";
import { renderWithUi, screen } from "@/__test__/renderWithUi.js";
import { ArticleRelatedCompaniesSection } from "./ArticleRelatedCompaniesSection.js";
import { listCompanies } from "@moto125/ui-fixtures/loaders.js";
import { esMessages } from "../../../../../messages/es.js";
import { articleContentLabels } from "../../../organisms/article/ArticleContent/ArticleContent.utils.js";

const sheet = {
  sheetLabels: articleContentLabels(esMessages).brandSheet,
  Link: "a",
} as const;

describe("ArticleRelatedCompaniesSection", () => {
  it("renders section heading and company cards", () => {
    const companies = listCompanies({ withImage: true }).slice(0, 2);
    expect(companies.length).toBeGreaterThan(0);

    renderWithUi(
      <ArticleRelatedCompaniesSection
        companies={companies}
        heading={esMessages.article.relatedCompanies}
        {...sheet}
      />,
    );

    expect(
      screen.getByRole("heading", {
        name: esMessages.article.relatedCompanies,
      }),
    ).toBeInTheDocument();
    expect(screen.getAllByRole("link").length).toBeGreaterThan(0);
  });

  it("shows the full sheet of a single one", () => {
    renderWithUi(
      <ArticleRelatedCompaniesSection
        companies={listCompanies({ withImage: true }).slice(0, 1)}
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

  it("returns null when companies is empty", () => {
    const { container } = renderWithUi(
      <ArticleRelatedCompaniesSection
        companies={[]}
        {...sheet}
        heading={esMessages.article.relatedCompanies}
      />,
    );
    expect(container).toBeEmptyDOMElement();
  });
});
