import { expect, it } from "vitest";
import { renderWithUi, screen } from "@/__test__/renderWithUi.js";
import { listCompanies } from "@moto125/ui-fixtures/loaders.js";
import { slugify } from "@/utils/slugify.js";
import { ArticleBrandSheet } from "./ArticleBrandSheet.js";

it("is one link to the page of the brand, without buttons", () => {
  const company = listCompanies({ withImage: true })[0]!;
  renderWithUi(
    <ArticleBrandSheet
      company={company}
      labels={{ ficha: "Ver modelos" }}
      Link="a"
    />,
  );
  expect(
    screen.getByRole("heading", { name: company.name }),
  ).toBeInTheDocument();
  expect(screen.getByRole("link")).toHaveAttribute(
    "href",
    `/marcas/${slugify(company.name)}`,
  );
  expect(screen.queryByRole("button")).toBeNull();
});
