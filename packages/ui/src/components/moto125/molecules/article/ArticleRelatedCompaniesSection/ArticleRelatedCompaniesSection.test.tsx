import { describe, expect, it } from "vitest";
import { renderWithUi, screen } from "@/__test__/renderWithUi.js";
import { ArticleRelatedCompaniesSection } from "./ArticleRelatedCompaniesSection.js";
import { listCompanies } from "@moto125/ui-fixtures/loaders.js";
import { esMessages } from "../../../../../messages/es.js";

describe("ArticleRelatedCompaniesSection", () => {
  it("renders section heading and company cards", () => {
    const companies = listCompanies({ withImage: true }).slice(0, 2);
    expect(companies.length).toBeGreaterThan(0);

    renderWithUi(
      <ArticleRelatedCompaniesSection
        companies={companies}
        heading={esMessages.article.relatedCompanies}
      />,
    );

    expect(
      screen.getByRole("heading", {
        name: esMessages.article.relatedCompanies,
      }),
    ).toBeInTheDocument();
    expect(screen.getAllByRole("link").length).toBeGreaterThan(0);
  });

  it("returns null when companies is empty", () => {
    const { container } = renderWithUi(
      <ArticleRelatedCompaniesSection
        companies={[]}
        heading={esMessages.article.relatedCompanies}
      />,
    );
    expect(container).toBeEmptyDOMElement();
  });
});
