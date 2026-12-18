import { describe, expect, it } from "vitest";
import { renderWithUi, screen } from "@/__test__/renderWithUi.js";
import { CompanyMediaListItem } from "./CompanyMediaListItem.js";
import { brandDetailFull } from "@moto125/ui-fixtures/loaders.js";

describe("CompanyMediaListItem", () => {
  it("renders a listitem link to the brand page", () => {
    renderWithUi(<CompanyMediaListItem company={brandDetailFull} />);

    expect(screen.getByRole("listitem")).toBeTruthy();
    const link = screen.getByRole("link");
    expect(link.getAttribute("href")).toMatch(/\/marcas\//);
    expect(link.textContent).toMatch(
      new RegExp(brandDetailFull.name ?? "", "i"),
    );
  });
});
