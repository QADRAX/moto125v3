import { describe, expect, it } from "vitest";
import { renderWithUi, screen } from "@/__test__/renderWithUi.js";
import { TaxonomyListItem } from "./TaxonomyListItem.js";

describe("TaxonomyListItem", () => {
  it("renders a listitem link for a class", () => {
    renderWithUi(
      <TaxonomyListItem
        variant="class"
        name="Scooter"
        href="/motos/scooter"
        count={12}
      />,
    );

    expect(screen.getByRole("listitem")).toBeTruthy();
    const link = screen.getByRole("link");
    expect(link.getAttribute("href")).toBe("/motos/scooter");
    expect(link.textContent).toMatch(/Scooter/i);
  });
});
