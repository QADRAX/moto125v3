import { describe, expect, it } from "vitest";
import { renderWithUi, screen } from "@/__test__/renderWithUi.js";
import { BrandsListView } from "./BrandsListView.js";
import { listCompanies, mirrorMotos } from "@moto125/ui-fixtures/loaders.js";

describe("BrandsListView", () => {
  it("renders brands with model count and without En tiendas badge", () => {
    const companies = listCompanies({ withImage: true, limit: 8 });
    renderWithUi(<BrandsListView companies={companies} />);
    expect(
      screen.getByRole("heading", { level: 1, name: "Marcas" }),
    ).toBeTruthy();
    expect(screen.getAllByRole("link").length).toBeGreaterThan(0);
    expect(screen.queryByText("En tiendas")).not.toBeInTheDocument();
  });

  it("shows filters badge when includeHistorical is on", () => {
    const companies = listCompanies({ activeOnly: false, limit: 12 });
    renderWithUi(
      <BrandsListView
        companies={companies}
        motos={mirrorMotos}
        query={{ includeHistorical: true }}
        pathname="/marcas"
      />,
    );
    expect(screen.getByTestId("catalog-filters-badge")).toHaveTextContent("1");
  });
});
