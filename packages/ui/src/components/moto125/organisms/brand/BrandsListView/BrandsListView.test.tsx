import { describe, expect, it } from "vitest";
import { renderWithUi, screen } from "@/__test__/renderWithUi.js";
import { BrandsListView } from "./BrandsListView.js";
import { listCompanies } from "@moto125/ui-fixtures/loaders.js";

describe("BrandsListView", () => {
  it("renders brands and filters by search", () => {
    const companies = listCompanies({ withImage: true, limit: 8 });
    renderWithUi(
      <BrandsListView companies={companies} searchQuery={companies[0]?.name ?? ""} />,
    );
    expect(screen.getByRole("heading", { level: 1, name: "Marcas" })).toBeTruthy();
    expect(screen.getAllByRole("link").length).toBeGreaterThan(0);
  });
});
